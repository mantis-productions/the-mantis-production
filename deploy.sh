#!/bin/bash
set -e

echo "🛠 Building project..."
npm run build

echo "🚀 Deploying to server..."
ssh bitnami@mantis.build "rm -rf /var/www/mantis.build/*"
scp -r build/* bitnami@mantis.build:/var/www/mantis.build/

echo "🔐 Fixing permissions..."
ssh bitnami@mantis.build << 'EOF'
  sudo chmod 755 /var/www/mantis.build
  sudo chmod 755 /var/www/mantis.build/assets
  sudo find /var/www/mantis.build -type f -exec chmod 644 {} \;
EOF

echo "✅ Deployment complete!"
