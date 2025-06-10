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

# create the $DIST directory if it does not exist
mkdir -p $DIST
# create the file $DIST/version.txt with the last two commits
git log --format="%H %cI (%D) \"%s\"" -n 2 > $DIST/version.txt

# Copy everything in $DIST into remote HTTPS static-Server
echo "copy ${DIST}/* to remote ${REMOTE_HOST}:${REMOTE_SSH_PORT}"
scp -i ${HOME}/.ssh/id_ed25519 -v -P ${REMOTE_SSH_PORT} -r ${DIST}/* ${REMOTE_HOST}:${REMOTE_TARGET}
 

