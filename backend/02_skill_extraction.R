# =============================================================================
# 02_skill_extraction.R
# Purpose : Build a tidy long-format table of (job_id, skill) with standardised
#           skill names. This is the canonical skill reference for all downstream
#           analysis.
# Author  : College DS Project
# =============================================================================

library(tidyverse)

# ---- 1. Load cleaned data ----------------------------------------------------
cat("=== Loading cleaned data ===\n")
jobs   <- readRDS("cleaned_jobs.rds")
skills <- readRDS("skills_clean_raw.rds")

cat("Jobs rows:", nrow(jobs), "\n")
cat("Skills rows:", nrow(skills), "\n")

# ---- 2. Start from the already-long skills_demand table ----------------------
# The raw skills_demand.csv is already one row per (job_id, skill).
# We keep that structure and enrich it with job metadata via a join.

skills_long <- skills %>%
  select(job_id, skill, skill_category, skill_level)

# ---- 3. Standardise skill name casing & spelling variants --------------------
# First, trim and title-case everything
skills_long <- skills_long %>%
  mutate(skill = str_trim(skill))

# Define a mapping of known spelling variants → canonical name.
# This catches the most common inconsistencies in Kaggle AI-job datasets.
skill_canonical <- c(
  "tensorflow"      = "TensorFlow",
  "Tensorflow"      = "TensorFlow",
  "TENSORFLOW"      = "TensorFlow",
  "pytorch"         = "PyTorch",
  "Pytorch"         = "PyTorch",
  "PYTORCH"         = "PyTorch",
  "scikit-learn"    = "Scikit-learn",
  "Scikit-Learn"    = "Scikit-learn",
  "sklearn"         = "Scikit-learn",
  "Sklearn"         = "Scikit-learn",
  "scikit learn"    = "Scikit-learn",
  "nlp"             = "NLP",
  "Nlp"             = "NLP",
  "sql"             = "SQL",
  "Sql"             = "SQL",
  "aws"             = "AWS",
  "Aws"             = "AWS",
  "gcp"             = "GCP",
  "Gcp"             = "GCP",
  "azure"           = "Azure",
  "AZURE"           = "Azure",
  "python"          = "Python",
  "PYTHON"          = "Python",
  "r"               = "R",
  "computer vision" = "Computer Vision",
  "Computer vision" = "Computer Vision",
  "deep learning"   = "Deep Learning",
  "Deep learning"   = "Deep Learning",
  "machine learning"= "Machine Learning",
  "Machine learning"= "Machine Learning",
  "docker"          = "Docker",
  "DOCKER"          = "Docker",
  "kubernetes"      = "Kubernetes",
  "KUBERNETES"      = "Kubernetes",
  "spark"           = "Spark",
  "SPARK"           = "Spark",
  "hadoop"          = "Hadoop",
  "HADOOP"          = "Hadoop",
  "tableau"         = "Tableau",
  "TABLEAU"         = "Tableau",
  "power bi"        = "Power BI",
  "Power bi"        = "Power BI",
  "Power Bi"        = "Power BI",
  "powerbi"         = "Power BI",
  "excel"           = "Excel",
  "EXCEL"           = "Excel",
  "java"            = "Java",
  "JAVA"            = "Java",
  "scala"           = "Scala",
  "SCALA"           = "Scala"
)

skills_long <- skills_long %>%
  mutate(
    # Apply canonical mapping; keep original if not in the map
    skill = if_else(skill %in% names(skill_canonical),
                    skill_canonical[skill],
                    skill)
  )

# ---- 4. Remove exact duplicates (same job + same skill after normalisation) --
n_before <- nrow(skills_long)
skills_long <- skills_long %>%
  distinct(job_id, skill, .keep_all = TRUE)
n_after <- nrow(skills_long)
cat("\nDe-duplicated:", n_before - n_after, "rows removed\n")

# ---- 5. Enrich with job-level metadata --------------------------------------
# Join selected columns from the jobs table so downstream scripts can filter
# by year, country, etc. without re-loading cleaned_jobs.rds every time.
job_meta <- jobs %>%
  select(job_id, job_title, standardized_title, role_category,
         country, industry, experience_level, remote_type,
         posted_year, salary_mid_usd, company_size)

skills_long <- skills_long %>%
  left_join(job_meta, by = "job_id")

# Report enrichment
n_enriched <- sum(!is.na(skills_long$posted_year))
cat("Skills rows enriched with job metadata:", n_enriched, "of", nrow(skills_long),
    sprintf("(%.1f%%)\n", 100 * n_enriched / nrow(skills_long)))

# ---- 6. Summary stats -------------------------------------------------------
cat("\nUnique skills after standardisation:", n_distinct(skills_long$skill), "\n")
cat("Top 15 skills by frequency:\n")
skills_long %>%
  count(skill, sort = TRUE) %>%
  head(15) %>%
  print()

# ---- 7. Save ----------------------------------------------------------------
saveRDS(skills_long, "skills_long.rds")
cat("\n✓ Saved skills_long.rds\n")
cat("=== 02_skill_extraction.R complete ===\n")
