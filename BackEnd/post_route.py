import json
import sys
from pathlib import Path

file_path = Path(__file__).parent / "file.json"

# the post should be a singluar item returned
# the item that was added or a message with success

new_item = json.load(sys.stdin)

try:
  with open(file_path, "r+") as file:
    current_data = json.load(file)

    for item in current_data:
      if item["id"] == new_item["id"]:
        raise ValueError("Items exists already")

    current_data.append(new_item)
    file.seek(0)
    file.truncate()
    json.dump(current_data, file, indent=4)
    print(json.dumps([{"message":"post success", "details":f"{new_item}"}], indent=4))

except Exception as e:
    print(json.dumps([{"message":"post failed to save", "details":f"{e}"}], indent=4))

finally:
  file.close()