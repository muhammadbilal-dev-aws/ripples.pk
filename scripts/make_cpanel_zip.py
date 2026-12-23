import os
import sys
import zipfile

print("=== Python cPanel Linux POSIX ZIP Builder ===")

stage_dir = sys.argv[1] if len(sys.argv) > 1 else "dist-cpanel-stage"
output_zip = sys.argv[2] if len(sys.argv) > 2 else "eminabadi-cpanel-deploy.zip"

if not os.path.exists(stage_dir):
    print(f"Error: Stage dir '{stage_dir}' does not exist!")
    sys.exit(1)

if os.path.exists(output_zip):
    os.remove(output_zip)

file_count = 0
dir_count = 0

with zipfile.ZipFile(output_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for root, dirs, files in os.walk(stage_dir):
        # 1. Add directories with POSIX drwxr-xr-x (0o755)
        for d in dirs:
            full_dir = os.path.join(root, d)
            rel_dir = os.path.relpath(full_dir, stage_dir).replace('\\', '/') + '/'
            zinfo = zipfile.ZipInfo(rel_dir)
            # 0o40755: Directory (0o40000) + rwxr-xr-x (0o755)
            zinfo.external_attr = 0o40755 << 16
            zf.writestr(zinfo, '')
            dir_count += 1

        # 2. Add files with POSIX permissions
        for f in files:
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, stage_dir).replace('\\', '/')
            zinfo = zipfile.ZipInfo(rel_path)

            # Executable files (0o100755: File + rwxr-xr-x)
            if f.endswith('.so.node') or f.endswith('.sh') or f == 'server.js':
                zinfo.external_attr = 0o100755 << 16
            else:
                # Regular files (0o100644: File + rw-r--r--)
                zinfo.external_attr = 0o100644 << 16

            with open(full_path, 'rb') as fp:
                zf.writestr(zinfo, fp.read())
            file_count += 1

size_mb = os.path.getsize(output_zip) / (1024 * 1024)
print(f"Successfully packaged {file_count} files and {dir_count} directories.")
print(f"File: {output_zip} ({size_mb:.2f} MB)")
print("All directories given POSIX 0755 permissions.")
print("All binaries given POSIX 0755 execute permissions.")

