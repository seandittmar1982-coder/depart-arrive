#!/bin/bash

# Base URL
BASE_URL="http://localhost:3000"

echo "Testing Endpoints at $BASE_URL"
echo "--------------------------------"

# 1. Test POST /leave
echo "1. POST /leave"
curl -X POST "$BASE_URL/leave" \
  -H "Content-Type: application/json" \
  -d '{"note": "Testing departure"}'
echo -e "\n"

# 2. Test GET /leave-history
echo "2. GET /leave-history"
curl -X GET "$BASE_URL/leave-history"
echo -e "\n"

# 3. Test POST /arrival
echo "3. POST /arrival"
curl -X POST "$BASE_URL/arrival" \
  -H "Content-Type: application/json" \
  -d '{"note": "Testing arrival"}'
echo -e "\n"

# 4. Test GET /arrival-history
echo "4. GET /arrival-history"
curl -X GET "$BASE_URL/arrival-history"
echo -e "\n"

echo "--------------------------------"
echo "Done."
