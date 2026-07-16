# =============================================================================
# 03_trend_aggregation.R
# Purpose : Compute skill-level trend summaries — frequency by year, by country,
#           overall top-30 skills, and salary statistics per skill.
#           Outputs tidy data frames as RDS + JSON for the frontend.
# Author  : College DS Project
# =============================================================================

library(tidyverse)
library(jsonlite)

# ---- 1. Load data ------------------------------------------------------------
cat("=== Loading skills_long.rds ===\n")
skills_long <- readRDS("skills_long.rds")

# Also load the country-level aggregate for additional context
country_trends <- readRDS("country_trends.rds")

cat("Skills rows:", nrow(skills_long), "\n")
cat("Unique skills:", n_distinct(skills_long$skill), "\n")

# ---- 2. Overall top-30 skills ------------------------------------------------
top30_overall <- skills_long %>%
  count(skill, name = "frequency", sort = TRUE) %>%
  slice_head(n = 30) %>%
  mutate(rank = row_number())

cat("\n--- Top 30 Skills (Overall) ---\n")
print(top30_overall)

# ---- 3. Skill frequency by year ----------------------------------------------
skill_by_year <- skills_long %>%
  filter(!is.na(posted_year)) %>%
  count(posted_year, skill, name = "frequency") %>%
  arrange(posted_year, desc(frequency))

# Also compute total jobs per year for normalised rates
jobs_per_year <- skills_long %>%
  filter(!is.na(posted_year)) %>%
  distinct(job_id, posted_year) %>%
  count(posted_year, name = "total_jobs")

skill_by_year <- skill_by_year %>%
  left_join(jobs_per_year, by = "posted_year") %>%
  mutate(
    # Percentage of jobs in that year that list this skill
    pct_of_jobs = round(100 * frequency / total_jobs, 2)
  )

cat("\n--- Skill x Year (sample) ---\n")
print(head(skill_by_year, 10))

# ---- 4. Skill frequency by country -------------------------------------------
skill_by_country <- skills_long %>%
  filter(!is.na(country)) %>%
  count(country, skill, name = "frequency") %>%
  arrange(country, desc(frequency))

# Top 5 skills per country for quick reference
top5_per_country <- skill_by_country %>%
  group_by(country) %>%
  slice_max(frequency, n = 5, with_ties = FALSE) %>%
  ungroup()

cat("\n--- Top 5 Skills per Country (sample) ---\n")
print(head(top5_per_country, 20))

# ---- 5. Salary statistics by skill -------------------------------------------
# Only use rows where salary data exists
salary_by_skill <- skills_long %>%
  filter(!is.na(salary_mid_usd)) %>%
  group_by(skill) %>%
  summarise(
    n_jobs       = n(),
    mean_salary  = round(mean(salary_mid_usd, na.rm = TRUE), 0),
    median_salary = round(median(salary_mid_usd, na.rm = TRUE), 0),
    min_salary   = round(min(salary_mid_usd, na.rm = TRUE), 0),
    max_salary   = round(max(salary_mid_usd, na.rm = TRUE), 0),
    sd_salary    = round(sd(salary_mid_usd, na.rm = TRUE), 0),
    .groups = "drop"
  ) %>%
  arrange(desc(n_jobs))

cat("\n--- Salary by Skill (top 15) ---\n")
print(head(salary_by_skill, 15))

# ---- 6. Skill frequency by year and country (combined) -----------------------
skill_year_country <- skills_long %>%
  filter(!is.na(posted_year), !is.na(country)) %>%
  count(posted_year, country, skill, name = "frequency") %>%
  arrange(posted_year, country, desc(frequency))

# ---- 7. Skill frequency by experience level ---------------------------------
skill_by_experience <- skills_long %>%
  filter(!is.na(experience_level)) %>%
  count(experience_level, skill, name = "frequency") %>%
  arrange(experience_level, desc(frequency))

# ---- 8. Skill frequency by industry -----------------------------------------
skill_by_industry <- skills_long %>%
  filter(!is.na(industry)) %>%
  count(industry, skill, name = "frequency") %>%
  arrange(industry, desc(frequency))

# ---- 9. Bundle into a single list and save -----------------------------------
trend_summary <- list(
  top30_overall      = top30_overall,
  skill_by_year      = skill_by_year,
  skill_by_country   = skill_by_country,
  top5_per_country   = top5_per_country,
  salary_by_skill    = salary_by_skill,
  skill_year_country = skill_year_country,
  skill_by_experience = skill_by_experience,
  skill_by_industry  = skill_by_industry,
  country_trends     = country_trends,       # include the auxiliary dataset
  jobs_per_year      = jobs_per_year
)

# Save as RDS (native R)
saveRDS(trend_summary, "trend_summary.rds")

# Save as JSON (for frontend / non-R consumers)
json_out <- toJSON(trend_summary, pretty = TRUE, auto_unbox = TRUE)
write(json_out, "trend_summary.json")

cat("\n✓ Saved trend_summary.rds and trend_summary.json\n")
cat("  JSON file size:", file.size("trend_summary.json") / 1e6, "MB\n")
cat("=== 03_trend_aggregation.R complete ===\n")
