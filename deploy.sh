#!/bin/bash
export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
SITE_DIR=/data/websites/lanos-logic.com
LOG=/var/log/lanos-logic-deploy.log

echo "[$(date)] Starting deployment..." >> $LOG
cd $SITE_DIR/repo
/usr/bin/git fetch origin && git reset --hard origin/main >> $LOG 2>&1

# Sync nginx.conf from repo to site dir
if [ -f "$SITE_DIR/repo/nginx.conf" ]; then
    cp $SITE_DIR/repo/nginx.conf $SITE_DIR/nginx.conf
    echo "[$(date)] nginx.conf synced from repo" >> $LOG
fi

if [ -d "$SITE_DIR/repo/frontend" ]; then
    cd $SITE_DIR/repo/frontend
    echo "[$(date)] Installing dependencies..." >> $LOG
    /usr/bin/yarn install >> $LOG 2>&1

    # Refresh canonical data.json from source, then regenerate SEO feeds
    # (llms.txt, llms-full.txt, sitemap.xml, robots.txt) BEFORE the build so
    # they are copied into build/. All steps non-fatal — a failure degrades to
    # the previously committed assets, never breaks the deploy.
    echo "[$(date)] Regenerating data.json + SEO assets..." >> $LOG
    /usr/bin/node $SITE_DIR/repo/mcp-server/extract_data.mjs >> $LOG 2>&1 || echo "[$(date)] extract_data failed (non-fatal)" >> $LOG
    SEO_BUILD_DATE=$(date +%F) /usr/bin/node scripts/generate-seo-assets.mjs >> $LOG 2>&1 || echo "[$(date)] SEO asset gen failed (non-fatal)" >> $LOG

    echo "[$(date)] Building React app (postbuild prerenders all routes)..." >> $LOG
    /usr/bin/yarn build >> $LOG 2>&1

    # Prerender-success gate: only replace the live html if the build produced
    # real prerendered route files (not just the empty SPA shell). Without this,
    # a failed prerender would wipe the site down to a blank shell.
    if [ -f "build/index.html" ] && [ -s "build/services/ai-agents/index.html" ]; then
        echo "[$(date)] Copying build to html..." >> $LOG
        # Clear regular + dotfiles, and copy with `build/.` so dot-dirs like
        # .well-known/ are included (plain `build/*` / `html/*` skip dotfiles,
        # which previously froze .well-known/ at its first-deploy contents).
        rm -rf $SITE_DIR/html/* $SITE_DIR/html/.[!.]*
        cp -a build/. $SITE_DIR/html/

        echo "[$(date)] Removing Emergent badge..." >> $LOG
        sed -i 's|<script src="https://assets.emergent.sh/scripts/emergent-main.js"></script>||g' $SITE_DIR/html/index.html
        sed -i 's|<a id="emergent-badge"[^>]*>.*</a>||g' $SITE_DIR/html/index.html

        # nginx serves this for any unmatched URL with a real 404 status. It is
        # the SPA shell (post badge-strip), so React still boots and renders its
        # not-found view. Previously every unknown URL returned 200 + the
        # homepage, which Google logged as "Crawled - currently not indexed".
        cp $SITE_DIR/html/index.html $SITE_DIR/html/404.html
        echo "[$(date)] 404.html written from SPA shell" >> $LOG

        # Served by k3s since 2026-12-10 (OnFire bead onfiremobile-6xh373.7): bake html + nginx.conf (+ the
        # upwork html) into the image site-lanos-logic-com and restart the pod. A refused bake (no index.html,
        # nginx -t fails) leaves the previous image serving. Rollback on websites:
        # site-image-deploy --rollback lanos-logic-com <tag>  (--tags lists them).
        if site-image-deploy lanos-logic-com $SITE_DIR/nginx.conf:/etc/nginx/conf.d/default.conf \
                $SITE_DIR/html:/usr/share/nginx/html \
                /data/websites/upwork.lanos-logic.com/html:/usr/share/nginx/upwork >> $LOG 2>&1; then
            echo "[$(date)] baked and restarted site-lanos-logic-com" >> $LOG
        else
            echo "[$(date)] BAKE FAILED: the live site keeps the previous image" >> $LOG
        fi
    else
        echo "[$(date)] BUILD/PRERENDER INCOMPLETE — keeping previous html (not wiping site)." >> $LOG
    fi

    # Post-deploy: validate the agent surface (MCP tools, .well-known, feeds).
    # Non-fatal — logs failures without blocking the deploy.
    echo "[$(date)] Running agent-surface smoke test..." >> $LOG
    /usr/bin/node scripts/smoke-agent-surface.mjs >> $LOG 2>&1 || echo "[$(date)] agent-surface smoke test reported failures (non-fatal)" >> $LOG
else
    echo "[$(date)] Static site - copying files..." >> $LOG
    cp -r $SITE_DIR/repo/* $SITE_DIR/html/ 2>/dev/null || true
fi

# Rebuild and restart MCP server if mcp-server/ changed
if [ -d "$SITE_DIR/repo/mcp-server" ]; then
    echo "[$(date)] Rebuilding MCP server..." >> $LOG
    cd $SITE_DIR/repo/mcp-server

    # Regenerate data.json from JS source files
    if [ -f "extract_data.mjs" ]; then
        /usr/bin/node extract_data.mjs >> $LOG 2>&1
        echo "[$(date)] data.json regenerated" >> $LOG
    fi

    # Served by k3s since 2026-12-10 (OnFire bead onfiremobile-6xh373.8, onfire-apps/lanos-mcp-server): build
    # the image as before, then app-image-deploy pushes it as :<ts> + :live and restarts the pod. Rollback on
    # websites: app-image-deploy --rollback lanos-mcp-server <tag>  (--tags lists them).
    docker build -t lanos-mcp-server:latest . >> $LOG 2>&1 \
        && /usr/local/sbin/app-image-deploy lanos-mcp-server /data/websites lanos-mcp >> $LOG 2>&1 \
        && echo "[$(date)] MCP server image pushed, k3s pod restarted" >> $LOG \
        || echo "[$(date)] MCP server deploy FAILED: the previous image keeps serving" >> $LOG
fi

# Redeploy the Free Tools API container (repo/tools-api -> /opt/lanos-tools-api).
# Static nginx can't run server-side tools, so the AI Crawler Access Checker is
# a small sidecar routed by Traefik PathPrefix(/api/tools). Deployed from a
# stable /opt compose project (no container-name conflict); non-fatal.
if [ -d "$SITE_DIR/repo/tools-api" ]; then
    echo "[$(date)] Deploying tools-api..." >> $LOG
    mkdir -p /opt/lanos-tools-api
    cp -a $SITE_DIR/repo/tools-api/. /opt/lanos-tools-api/
    # k3s since 2026-12-10 (onfire-apps/lanos-tools-api): build, push :<ts> + :live, restart the pod.
    /usr/local/sbin/app-image-deploy lanos-tools-api /opt/lanos-tools-api lanos-tools-api >> $LOG 2>&1 \
        && echo "[$(date)] tools-api up" >> $LOG \
        || echo "[$(date)] tools-api deploy failed (non-fatal)" >> $LOG
fi

# Notify IndexNow (Bing, Yandex, Seznam, Naver) that the sitemap URLs changed.
# Runs last, so it only ever announces content that is already live. This is the
# fastest route into Bing's index, which matters beyond Bing itself because
# ChatGPT's search leans on it. The script existed since the SEO work but was
# never wired up — its own header said "run it manually after a deploy", which
# in practice meant it never ran. Non-fatal: a failed ping must not fail a
# deploy that has already shipped.
if [ -f "$SITE_DIR/repo/frontend/scripts/indexnow-ping.mjs" ]; then
    echo "[$(date)] Pinging IndexNow..." >> $LOG
    /usr/bin/node $SITE_DIR/repo/frontend/scripts/indexnow-ping.mjs >> $LOG 2>&1 \
        && echo "[$(date)] IndexNow ping sent" >> $LOG \
        || echo "[$(date)] IndexNow ping failed (non-fatal)" >> $LOG
fi

echo "[$(date)] Deployment complete" >> $LOG
