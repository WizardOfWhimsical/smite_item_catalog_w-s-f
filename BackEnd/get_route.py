import json
import sys
from pathlib import Path

# append
# this opens reads data to a varailable then new dict added to the end
# of the list so that we can write the data back to the file

file_path = Path(__file__).parent / "file.json"

def read_smite_items():
  try:
    with open(file_path, "r") as file:
      current_data = json.load(file)
    # this is what is read as the json object by the frontend
      print(json.dumps(current_data, indent=4))
  except Exception as e:
    print(json.dumps([{"message":"post failed to save", "details":f"{e}"}], indent=4))
  finally:
    file.close()

read_smite_items()

# Flag  Action
# "w"   Write (creates or overwrites).
# "a"   Append (adds to existing content).
# "r"   Read

# Method           | Purpose
# json.dump()	   | Python object → JSON file
# json.dumps()	   | Python object → JSON string
# json.load()	   | JSON file → Python object
# json.loads()	   | JSON string → Python object
# file.write()	   | Write string to file
# file.writelines()| Write iterable of strings to file
# item_name = input("item name")

# stats = input("stats")
# while stats != "q":
#     stats = input(" additional stats")

# effects = input("what kind of effect").split()
# while effects != "q":
#     effects = input("what kind of effect").split()
# data = {"item_name": item_name, "stats": stats, "effects": effects}

# # if yes on previous promt trigger next step
# #
# # write
# with open("data.json", "w") as file:
#     json.dump(data, file)

# # append
# with open("data.json", "a+") as file:
#     json.dump(data, file, indent=4)

# # read
# with open("data.json", "r") as file:
#     data = json.load(file)

# # json.dump() — Formatted / readable JSON
# with open("data.json", "w") as file:
#     json.dump(data, file, indent=4)
