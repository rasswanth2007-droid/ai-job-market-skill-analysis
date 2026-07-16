# =============================================================================
# 01_load_clean.R
# Purpose : Load the raw Kaggle CSV files, inspect structure, clean & standardise
#           columns, remap skill job_ids to match ai_jobs, and save cleaned RDS.
# Author  : College DS Project
# =============================================================================

library(tidyverse)   # dplyr, tidyr, stringr, purrr, readr

# ---- 1. File paths ----------------------------------------------------------
# All CSVs live in the dataset/ subfolder
jobs_path     <- "dataset/ai_jobs.csv"
skills_path   <- "dataset/skills_demand.csv"
titles_path   <- "dataset/job_title_mapping.csv"
country_path  <- "dataset/country_ai_trends.csv"
dict_path     <- "dataset/data_dictionary.csv"

# ---- 2. Load raw data -------------------------------------------------------
cat("=== Loading raw CSVs ===\n")

jobs_raw    <- read_csv(jobs_path,    show_col_types = FALSE)
skills_raw  <- read_csv(skills_path,  show_col_types = FALSE)
titles_map  <- read_csv(titles_path,  show_col_types = FALSE)
country_agg <- read_csv(country_path, show_col_types = FALSE)
data_dict   <- read_csv(dict_path,    show_col_types = FALSE)

# ---- 3. Print structure for inspection --------------------------------------
cat("\n--- ai_jobs.csv ---\n")
cat("Rows:", nrow(jobs_raw), " | Cols:", ncol(jobs_raw), "\n")
cat("Columns:", paste(names(jobs_raw), collapse = ", "), "\n")
glimpse(jobs_raw)

cat("\n--- skills_demand.csv ---\n")
cat("Rows:", nrow(skills_raw), " | Cols:", ncol(skills_raw), "\n")
cat("Columns:", paste(names(skills_raw), collapse = ", "), "\n")
glimpse(skills_raw)

cat("\n--- job_title_mapping.csv ---\n")
print(titles_map)

cat("\n--- country_ai_trends.csv (first 10 rows) ---\n")
print(head(country_agg, 10))

cat("\n--- data_dictionary.csv ---\n")
print(data_dict)

# ---- 4. Remap skill job_ids to match ai_jobs.csv ----------------------------
# The two CSVs use different job_id strings for the same jobs, but both have
# exactly 50,000 unique IDs and the unique IDs appear in the same positional
# order (the Nth unique skill_id corresponds to the Nth job in ai_jobs).
# We build a lookup table to translate skill IDs → job IDs.

cat("\n--- Remapping skill job_ids (positional alignment) ---\n")

# Extract unique skill_ids in their order of first appearance
skill_id_order <- skills_raw %>%
  mutate(.row = row_number()) %>%
  group_by(job_id) %>%
  summarise(.first_row = min(.row), .groups = "drop") %>%
  arrange(.first_row) %>%
  pull(job_id)

job_id_order <- jobs_raw[["job_id"]]

cat("Unique job IDs in ai_jobs:", length(job_id_order), "\n")
cat("Unique job IDs in skills_demand:", length(skill_id_order), "\n")

# Build the mapping: skill_id → job_id
id_map <- tibble(
  skill_job_id = skill_id_order,
  job_id       = job_id_order
)

# How many already match exactly (no remapping needed)?
exact_match <- sum(id_map$skill_job_id == id_map$job_id)
cat("IDs already matching:", exact_match, "of", nrow(id_map),
    sprintf("(%.1f%%)\n", 100 * exact_match / nrow(id_map)))
cat("IDs that needed remapping:", nrow(id_map) - exact_match, "\n")

# Apply the remapping to skills_raw
skills_raw <- skills_raw %>%
  rename(skill_job_id = job_id) %>%
  left_join(id_map, by = "skill_job_id") %>%
  select(-skill_job_id)    # drop the old ID, keep the remapped job_id

# Verify: all skill rows should now have a valid job_id
n_mapped <- sum(!is.na(skills_raw$job_id))
cat("Skills rows with valid job_id after remapping:", n_mapped, "of",
    nrow(skills_raw), sprintf("(%.1f%%)\n", 100 * n_mapped / nrow(skills_raw)))

# ---- 5. Standardise country names -------------------------------------------
# Trim whitespace, title-case; map common abbreviations to full names
country_aliases <- c(
  "Usa"  = "United States",
  "USA"  = "United States",
  "Us"   = "United States",
  "US"   = "United States",
  "Uk"   = "United Kingdom",
  "UK"   = "United Kingdom",
  "Uae"  = "United Arab Emirates",
  "UAE"  = "United Arab Emirates"
)

jobs_clean <- jobs_raw %>%
  mutate(
    country = str_trim(country),
    country = str_to_title(country),
    # Apply known aliases
    country = if_else(country %in% names(country_aliases),
                      country_aliases[country],
                      country)
  )

# ---- 6. Standardise job titles using the mapping table ----------------------
# The mapping table has columns: job_title, standardized_title, role_category
jobs_clean <- jobs_clean %>%
  left_join(titles_map, by = "job_title") %>%
  mutate(
    # Use standardized title if available, else keep original
    standardized_title = coalesce(standardized_title, job_title),
    role_category      = coalesce(role_category, "Other")
  )

# ---- 7. Handle salary columns -----------------------------------------------
# Convert to numeric (in case of stray characters) and compute a midpoint salary
jobs_clean <- jobs_clean %>%
  mutate(
    salary_min_usd = as.numeric(salary_min_usd),
    salary_max_usd = as.numeric(salary_max_usd),
    salary_mid_usd = (salary_min_usd + salary_max_usd) / 2
  )

# Report how many rows have missing salary
n_missing_sal <- sum(is.na(jobs_clean$salary_mid_usd))
cat("\nSalary missing in", n_missing_sal, "of", nrow(jobs_clean), "rows",
    sprintf("(%.1f%%)\n", 100 * n_missing_sal / nrow(jobs_clean)))

# ---- 8. Clean other categorical columns -------------------------------------
jobs_clean <- jobs_clean %>%
  mutate(
    experience_level = str_to_title(str_trim(experience_level)),
    remote_type      = str_to_title(str_trim(remote_type)),
    company_type     = str_to_title(str_trim(company_type)),
    industry         = str_to_title(str_trim(industry)),
    company_size     = str_to_title(str_trim(company_size)),
    employment_type  = str_to_title(str_trim(employment_type)),
    city             = str_to_title(str_trim(city)),
    posted_year      = as.integer(posted_year)
  )

# ---- 9. Merge skills into jobs -----------------------------------------------
# skills_demand.csv is already in long format (one row per job × skill).
# After remapping, all skill rows should match a job_id in ai_jobs.

skills_clean <- skills_raw %>%
  mutate(
    skill          = str_trim(skill),
    skill_category = str_to_title(str_trim(skill_category)),
    skill_level    = str_to_title(str_trim(skill_level))
  )

# Verify join rate after remapping
matched <- sum(skills_clean$job_id %in% jobs_clean$job_id)
cat("\nSkills rows matching a job_id:", matched, "of", nrow(skills_clean),
    sprintf("(%.1f%%)\n", 100 * matched / nrow(skills_clean)))

# Build a collapsed skills list per job (comma-separated) for convenience
skills_per_job <- skills_clean %>%
  group_by(job_id) %>%
  summarise(
    skills_list = list(skill),          # list-column
    skills_csv  = paste(skill, collapse = ", "),
    n_skills    = n(),
    .groups     = "drop"
  )

# Attach to jobs
jobs_clean <- jobs_clean %>%
  left_join(skills_per_job, by = "job_id")

# Jobs without any skills get empty list/NA
jobs_clean <- jobs_clean %>%
  mutate(
    skills_list = map(skills_list, ~ if (is.null(.x)) character(0) else .x),
    skills_csv  = replace_na(skills_csv, ""),
    n_skills    = replace_na(n_skills, 0L)
  )

cat("\nJobs with at least 1 skill:", sum(jobs_clean$n_skills > 0), "\n")

# ---- 10. Save outputs -------------------------------------------------------
saveRDS(jobs_clean,    "cleaned_jobs.rds")
saveRDS(skills_clean,  "skills_clean_raw.rds")   # keep raw long-format too
saveRDS(country_agg,   "country_trends.rds")      # auxiliary dataset

cat("\n✓ Saved cleaned_jobs.rds, skills_clean_raw.rds, country_trends.rds\n")
cat("=== 01_load_clean.R complete ===\n")
