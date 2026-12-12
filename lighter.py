import pandas as pd
import os

# Ask for the folder name (the "deythang" part)
folder_name = input("Enter the folder name (e.g. deythang): ").strip()

# Build path: <current_folder>/<folder_name>/final.xlsx
current_folder = os.path.dirname(os.path.abspath(__file__))
excel_file = os.path.join(current_folder, folder_name, "final.xlsx")

print(f"\n📁 Using file: {excel_file}")

# Validate the file exists before doing anything
if not os.path.exists(excel_file):
    print(f"❌ ERROR: File not found at {excel_file}")
    print("   Check the folder name and that final.xlsx exists inside it.")
    raise SystemExit(1)

# Read the Excel file
df = pd.read_excel(excel_file, sheet_name=0)

print("=" * 60)
print("🚀 STARTING STEP 1, 2, 3, 4 & 5")
print("=" * 60)

# ============================================
# STEP 1: Rearrange columns
# ============================================
print("\n📌 STEP 1: Rearranging columns...")

# Validate required columns exist
required_cols = ['KhasraNumber', 'OwnerName', 'FathersName', 'KhatiyanNo', 'TotArea', 'farm_land_plotid']
missing = [c for c in required_cols if c not in df.columns]
if missing:
    print(f"❌ ERROR: Missing required columns in Sheet1: {missing}")
    print(f"   Available columns: {list(df.columns)}")
    raise SystemExit(1)

new_df = pd.DataFrame({
    'KhasraNumber': df['KhasraNumber'],
    'sub_survey_no': 'NA',
    'owner_no': 1,
    'OwnerName': df['OwnerName'],
    'FathersName': df['FathersName'],
    'identifier_type': 'C/O',
    'KhatiyanNo': df['KhatiyanNo'],
    'TotArea': df['TotArea'],
    'village_code': '',
    'geometry_wkt': '',
    'farmland_id': df['farm_land_plotid'],   # ← pulled from existing column
    'farmer_id': 'NA'
})

print(f"   ✅ Rearranged {len(new_df)} rows")

# ============================================
# STEP 2: Rename columns
# ============================================
print("\n📌 STEP 2: Renaming columns...")

new_df.rename(columns={
    'KhasraNumber': 'survey_no',
    'OwnerName': 'owner_name',
    'FathersName': 'identifier_name',
    'KhatiyanNo': 'main_owner_no',
    'TotArea': 'extent'
}, inplace=True)

print(f"   ✅ Columns renamed successfully")
print(f"   📋 Final columns: {list(new_df.columns)}")

# ============================================
# STEP 3: Fill geometry_wkt using VLOOKUP from Sheet2
# ============================================
print("\n📌 STEP 3: Filling geometry_wkt from Sheet2...")

try:
    df_lookup = pd.read_excel(excel_file, sheet_name=1)

    lookup_col = df_lookup.columns[0]
    geometry_col = df_lookup.columns[1]

    print(f"   📋 Lookup table: {len(df_lookup)} rows")
    print(f"   🔍 Matching on: '{lookup_col}'")
    print(f"   📐 Getting geometry from: '{geometry_col}'")

    lookup_dict = dict(zip(df_lookup[lookup_col], df_lookup[geometry_col]))

    new_df['geometry_wkt'] = new_df['survey_no'].map(lookup_dict)
    new_df['geometry_wkt'] = new_df['geometry_wkt'].fillna('')

    filled = (new_df['geometry_wkt'] != '').sum()
    unmatched = (new_df['geometry_wkt'] == '').sum()

    print(f"   ✅ Filled geometry_wkt: {filled} rows")
    print(f"   ⚠️  Unmatched rows: {unmatched} rows")

except Exception as e:
    print(f"   ⚠️  Could not read Sheet2: {e}")
    print(f"   ⚠️  geometry_wkt left empty")

# ============================================
# STEP 4: Delete rows where geometry_wkt is blank
# ============================================
print("\n📌 STEP 4: Deleting rows with blank geometry_wkt...")

before_count = len(new_df)
new_df = new_df[new_df['geometry_wkt'] != ''].reset_index(drop=True)
after_count = len(new_df)
deleted_count = before_count - after_count

print(f"   ✅ Before: {before_count} rows")
print(f"   ✅ After: {after_count} rows")
print(f"   🗑️  Deleted: {deleted_count} rows with blank geometry_wkt")

# ============================================
# Save the final file
# ============================================
print("\n💾 Saving final file...")

try:
    with pd.ExcelWriter(excel_file, engine='openpyxl', mode='w') as writer:
        new_df.to_excel(writer, sheet_name='Sheet1', index=False)
        try:
            df_lookup.to_excel(writer, sheet_name='Sheet2', index=False)
        except:
            pass
    print(f"   ✅ Saved to: {excel_file}")
except PermissionError:
    new_file = os.path.join(current_folder, folder_name, "final_processed.xlsx")
    with pd.ExcelWriter(new_file, engine='openpyxl', mode='w') as writer:
        new_df.to_excel(writer, sheet_name='Sheet1', index=False)
        try:
            df_lookup.to_excel(writer, sheet_name='Sheet2', index=False)
        except:
            pass
    print(f"   ⚠️  Original file was locked! Saved to: {new_file}")

print(f"\n✅ ALL STEPS COMPLETED SUCCESSFULLY!")
print(f"📁 File saved: {excel_file}")
print(f"📊 Total rows: {len(new_df)}")
print(f"\n📋 Final column order:")
for i, col in enumerate(new_df.columns, 1):
    print(f"   {i}. {col}")

print("\n" + "=" * 60)
print("🏁 DONE!")
print("=" * 60)