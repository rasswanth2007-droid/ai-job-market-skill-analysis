# =============================================================================
# 05_api.R
# Purpose : Plumber REST API exposing pre-aggregated skill/job data as JSON.
#           This is the bridge between the R backend and the frontend dashboard.
# Author  : College DS Project
# -----------------------------------------------------------------------------
# Example curl commands (run the API first with: Rscript -e "plumber::plumb('05_api.R')$run(port=8000)")
#
#   curl http://localhost:8000/skills/top?n=30
#   curl http://localhost:8000/skills/trend?skill=Python
#   curl http://localhost:8000/skills/salary
#   curl http://localhost:8000/network
#   curl http://localhost:8000/filters
#
# =============================================================================

library(plumber)
library(jsonlite)
library(tidyverse)

# ---- Load pre-computed data at startup (runs once) ---------------------------
trend     <- readRDS("trend_summary.rds")
network   <- readRDS("skill_network.rds")
jobs      <- readRDS("cleaned_jobs.rds")
skills_long <- readRDS("skills_long.rds")

# ---- CORS setup (allows any frontend origin to call this API) ----------------
#* @filter cors
function(req, res) {
  res$setHeader("Access-Control-Allow-Origin", "*")
  res$setHeader("Access-Control-Allow-Methods", "GET, OPTIONS")
  res$setHeader("Access-Control-Allow-Headers", "Content-Type")

  # Handle preflight OPTIONS request
  if (req$REQUEST_METHOD == "OPTIONS") {
    res$status <- 200
    return(list())
  }

  plumber::forward()
}

# ==============================================================================
# ENDPOINT 1: /skills/top — Top N skills by overall frequency
# ==============================================================================
#* Return the top N skills by frequency (default N=30)
#* @get /skills/top
#* @param n:int Number of top skills to return (default 30)
#* @serializer json
function(n = 30) {
  n <- as.integer(n)
  # Clamp to reasonable range
  n <- max(1, min(n, 100))

  result <- trend$top30_overall %>%
    head(n)

  # If user requests more than what's in top30, recompute from skills_long
  if (n > nrow(trend$top30_overall)) {
    result <- skills_long %>%
      count(skill, name = "frequency", sort = TRUE) %>%
      slice_head(n = n) %>%
      mutate(rank = row_number())
  }

  list(
    status = "ok",
    count  = nrow(result),
    data   = result
  )
}

# ==============================================================================
# ENDPOINT 2: /skills/trend — Frequency of a specific skill by year
# ==============================================================================
#* Return the year-by-year frequency trend for a given skill
#* @get /skills/trend
#* @param skill:character Skill name to look up (case-insensitive match)
#* @serializer json
function(skill = "") {
  if (skill == "") {
    return(list(status = "error", message = "Please provide a 'skill' parameter"))
  }

  # Case-insensitive match using .data pronoun to avoid column/parameter conflict
  skill_lower <- str_to_lower(skill)
  matched <- trend$skill_by_year %>%
    filter(str_to_lower(.data$skill) == skill_lower) %>%
    arrange(posted_year)

  if (nrow(matched) == 0) {
    return(list(
      status  = "not_found",
      message = paste0("No data found for skill '", skill, "'"),
      suggestion = "Try /skills/top to see available skills"
    ))
  }

  list(
    status = "ok",
    skill  = skill,
    years  = nrow(matched),
    data   = matched
  )
}

# ==============================================================================
# ENDPOINT 3: /skills/salary — Skill vs average salary table
# ==============================================================================
#* Return salary statistics for each skill
#* @get /skills/salary
#* @serializer json
function() {
  result <- trend$salary_by_skill %>%
    arrange(desc(mean_salary))

  list(
    status = "ok",
    count  = nrow(result),
    data   = result
  )
}

# ==============================================================================
# ENDPOINT 4: /network — Skill co-occurrence edge + node data
# ==============================================================================
#* Return the skill co-occurrence network (edges and nodes)
#* @get /network
#* @serializer json
function() {
  list(
    status    = "ok",
    threshold = network$threshold,
    edges     = list(
      count = nrow(network$edges),
      data  = network$edges
    ),
    nodes     = list(
      count = nrow(network$nodes),
      data  = network$nodes
    )
  )
}

# ==============================================================================
# ENDPOINT 5: /filters — Distinct values for frontend dropdown population
# ==============================================================================
#* Return distinct filter values for country, experience_level, and industry
#* @get /filters
#* @serializer json
function() {
  countries <- jobs %>%
    filter(!is.na(country)) %>%
    distinct(country) %>%
    arrange(country) %>%
    pull(country)

  experience_levels <- jobs %>%
    filter(!is.na(experience_level)) %>%
    distinct(experience_level) %>%
    arrange(experience_level) %>%
    pull(experience_level)

  industries <- jobs %>%
    filter(!is.na(industry)) %>%
    distinct(industry) %>%
    arrange(industry) %>%
    pull(industry)

  remote_types <- jobs %>%
    filter(!is.na(remote_type)) %>%
    distinct(remote_type) %>%
    arrange(remote_type) %>%
    pull(remote_type)

  years <- jobs %>%
    filter(!is.na(posted_year)) %>%
    distinct(posted_year) %>%
    arrange(posted_year) %>%
    pull(posted_year)

  company_sizes <- jobs %>%
    filter(!is.na(company_size)) %>%
    distinct(company_size) %>%
    arrange(company_size) %>%
    pull(company_size)

  list(
    status = "ok",
    filters = list(
      country          = countries,
      experience_level = experience_levels,
      industry         = industries,
      remote_type      = remote_types,
      posted_year      = years,
      company_size     = company_sizes
    )
  )
}

# ==============================================================================
# BONUS: /health — Simple health check endpoint
# ==============================================================================
#* Health check
#* @get /health
#* @serializer json
function() {
  list(
    status    = "ok",
    timestamp = Sys.time(),
    data_loaded = list(
      jobs_rows   = nrow(jobs),
      skills_rows = nrow(skills_long),
      network_edges = nrow(network$edges),
      network_nodes = nrow(network$nodes)
    )
  )
}
