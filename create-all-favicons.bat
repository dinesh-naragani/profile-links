@echo off
echo Creating favicons from dinesh_site_logo.png...

copy "dinesh_site_logo.png" "public\favicon-192x192.png"
copy "dinesh_site_logo.png" "public\favicon-128x128.png"
copy "dinesh_site_logo.png" "public\favicon-152x152.png"
copy "dinesh_site_logo.png" "public\favicon-144x144.png"
copy "dinesh_site_logo.png" "public\favicon-120x120.png"
copy "dinesh_site_logo.png" "public\favicon-114x114.png"
copy "dinesh_site_logo.png" "public\favicon-76x76.png"
copy "dinesh_site_logo.png" "public\favicon-72x72.png"
copy "dinesh_site_logo.png" "public\favicon-64x64.png"
copy "dinesh_site_logo.png" "public\favicon-60x60.png"
copy "dinesh_site_logo.png" "public\favicon-57x57.png"
copy "dinesh_site_logo.png" "public\favicon-48x48.png"
copy "dinesh_site_logo.png" "public\favicon-32x32.png"
copy "dinesh_site_logo.png" "public\favicon-16x16.png"
copy "dinesh_site_logo.png" "public\favicon.ico"
copy "dinesh_site_logo.png" "public\apple-touch-icon.png"

echo All favicon sizes created from dinesh_site_logo.png!
echo.
echo Favicon files created:
echo - favicon.ico (main favicon)
echo - favicon-16x16.png to favicon-192x192.png (various sizes)
echo - apple-touch-icon.png (for mobile devices)
