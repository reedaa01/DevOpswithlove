#!/bin/bash

ram=$(free -m) # la ram disponible 
uptime=$(uptime -p) # la charge de system
dt=$(date -u)
np=$(nproc)
disque=$(df -h /)

echo "$dt"
echo "$np"
echo "$ram"
echo "$disque"
