#!/bin/sh
# Generates simple flag placeholders (ISO code labels)
DIR="$(dirname "$0")/../img/flags"
mkdir -p "$DIR"
for code in us ca gb fr de es it ro nl hr ae at sg tw in vn ph hk jp th; do
  upper=$(echo "$code" | tr 'a-z' 'A-Z')
  cat > "$DIR/$code.svg" <<EOF
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 36" role="img" aria-label="$upper">
  <rect width="48" height="36" rx="4" fill="#1a3d2e"/>
  <text x="24" y="23" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#e8f0ed">$upper</text>
</svg>
EOF
done
