# =============================================================================
# run_all.R
# Purpose : Execute all pipeline scripts in order, then optionally start the API
# Usage   : Rscript run_all.R          (runs pipeline only)
#           Rscript run_all.R --api     (runs pipeline + starts API on port 8000)
# =============================================================================

cat("============================================================\n")
cat("  AI & Data Science Job Market — R Backend Pipeline\n")
cat("============================================================\n\n")

# Run scripts in sequence
scripts <- c(
  "01_load_clean.R",
  "02_skill_extraction.R",
  "03_trend_aggregation.R",
  "04_skill_network.R"
)

for (script in scripts) {
  cat("\n========================================\n")
  cat("  Running:", script, "\n")
  cat("========================================\n")
  source(script, local = new.env())
  cat("\n")
}

cat("\n============================================================\n")
cat("  Pipeline complete! All RDS/CSV/JSON outputs generated.\n")
cat("============================================================\n")

# If --api flag passed, start the plumber API
args <- commandArgs(trailingOnly = TRUE)
if ("--api" %in% args) {
  cat("\nStarting Plumber API on http://localhost:8000 ...\n")
  library(plumber)
  pr <- plumb("05_api.R")
  pr_run(pr, port = 8000, host = "0.0.0.0")
}
