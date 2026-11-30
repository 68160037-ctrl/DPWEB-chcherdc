#!/bin/bash
find . -maxdepth 1 -not -path '.' | wc -l | tr -d ' '
