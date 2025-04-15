#!/usr/bin/env bash

# script to deploy sunray to remote static https server
#
# Usage:
# 1. copy this file to
# ./autodeploy.sh
#
# 2. Change the path to ssh private key at scp command
# 3. Call `autodeploy.sh` to deploy $DIST in $REMOTE_TARGET
#
# Function:
#
# This script copies the static-files in DIST to the remote host at
# /var/www/html/sunray

REMOTE_HOST=${1:-markov.htwsaar.de}
REMOTE_SSH_PORT=${2:-22}

DIST=dist
REMOTE_TARGET=/var/www/html/sunray/

if ! git diff-index --quiet HEAD --; then
    echo "Please commit your change!"
    exit 1
fi
 
git log --format="%H %cI (%D) \"%s\"" -n 2 > $DIST/version.txt

echo "copy ${DIST}/* to remote ${REMOTE_HOST}:${REMOTE_SSH_PORT}"
scp -i ${HOME}/.ssh/id_ed25519 -v -P ${REMOTE_SSH_PORT} ${DIST}/* ${REMOTE_HOST}:${REMOTE_TARGET}
 

