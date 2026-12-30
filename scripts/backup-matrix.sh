#!/usr/bin/env bash
set -euo pipefail

# POLARIS Matrix Homeserver Backup Script (Tuwunel RocksDB + tuwunel.toml)
# Never archives initial-credentials.txt; sets 0600 permissions; prunes >7 archives.

DATA_DIR="${POLARIS_MATRIX_DATA_DIR:-$HOME/.local/share/polaris-matrix/db}"
CONFIG_FILE="${POLARIS_MATRIX_CONFIG:-$HOME/.config/polaris-matrix/tuwunel.toml}"
BACKUP_DIR="${POLARIS_MATRIX_BACKUP_DIR:-/var/lib/polaris/backups/matrix}"
MAX_BACKUPS="${POLARIS_MATRIX_MAX_BACKUPS:-7}"

if [ ! -d "$DATA_DIR" ]; then
  echo "ERROR: Matrix data directory not found: $DATA_DIR" >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

STAMP="$(date -u +%Y-%m-%dT%H-%M-%SZ)"
OUT="$BACKUP_DIR/matrix-backup-${STAMP}.tar.gz"

umask 077
if [ -f "$CONFIG_FILE" ]; then
  tar -czf "$OUT" -C "$(dirname "$DATA_DIR")" "$(basename "$DATA_DIR")" -C "$(dirname "$CONFIG_FILE")" "$(basename "$CONFIG_FILE")"
else
  tar -czf "$OUT" -C "$(dirname "$DATA_DIR")" "$(basename "$DATA_DIR")"
fi

chmod 600 "$OUT"
# Verify archive readability
tar -tzf "$OUT" >/dev/null

# Prune older archives beyond MAX_BACKUPS
mapfile -t ARCHIVES < <(ls -1t "$BACKUP_DIR"/matrix-backup-*.tar.gz 2>/dev/null || true)
if [ "${#ARCHIVES[@]}" -gt "$MAX_BACKUPS" ]; then
  for OLD in "${ARCHIVES[@]:$MAX_BACKUPS}"; do
    rm -f "$OLD"
  done
fi

echo "MATRIX_BACKUP_OK: $OUT ($(stat -c%s "$OUT") bytes)"
