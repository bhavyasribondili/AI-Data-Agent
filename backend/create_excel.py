import pandas as pd

# Sample data
data = {
    "Name": ["Bhavya", "Arjun", "Meera"],
    "Age": [22, 25, 28],
    "City": ["Bangalore", "Chennai", "Delhi"]
}

# Convert to DataFrame
df = pd.DataFrame(data)

# Save to Excel
df.to_excel("sample.xlsx", index=False)

print("✅ sample.xlsx created successfully!")
import pandas as pd

# Create sample "dirty" data
data = {
    "Name": ["Alice", "Bob", "Charlie", None, "Eve"],  # None = missing
    "Age": [25, "thirty", 28, 35, None],              # Non-numeric value
    "City": ["Bangalore", "Delhi", None, "Mumbai", "Chennai"],  # Missing city
    "Salary": [50000, 60000, "fifty-five", None, 70000]         # Dirty salary
}

# Convert to DataFrame
df = pd.DataFrame(data)

# Add an unnamed column
df[""] = ["extra1", "extra2", "extra3", "extra4", "extra5"]

# Save as Excel file
df.to_excel("dirty_test.xlsx", index=False)

print("✅ Dirty Excel file created: dirty_test.xlsx")
