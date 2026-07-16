# =============================================================================
# 04_skill_network.R
# Purpose : Build a skill co-occurrence network from job postings with 2+ skills.
#           Output an edge list (skill_a, skill_b, weight) and a node table
#           (skill, total_frequency) for frontend graph visualisation.
# Author  : College DS Project
# =============================================================================

library(tidyverse)
library(igraph)

# ---- 1. Load data ------------------------------------------------------------
cat("=== Loading skills_long.rds ===\n")
skills_long <- readRDS("skills_long.rds")

cat("Total skill-job rows:", nrow(skills_long), "\n")

# ---- 2. Filter to jobs with 2+ skills (needed for co-occurrence) -------------
skills_per_job <- skills_long %>%
  count(job_id, name = "n_skills")

multi_skill_jobs <- skills_per_job %>%
  filter(n_skills >= 2) %>%
  pull(job_id)

cat("Jobs with 2+ skills:", length(multi_skill_jobs),
    "of", n_distinct(skills_long$job_id), "total\n")

skills_multi <- skills_long %>%
  filter(job_id %in% multi_skill_jobs) %>%
  select(job_id, skill) %>%
  distinct()

# ---- 3. Build co-occurrence pairs --------------------------------------------
# For each job, generate all unique pairs of skills
cat("\nBuilding co-occurrence pairs (this may take a moment)...\n")

co_pairs <- skills_multi %>%
  inner_join(skills_multi, by = "job_id", relationship = "many-to-many") %>%
  filter(skill.x < skill.y) %>%            # avoid duplicates & self-loops
  rename(skill_a = skill.x, skill_b = skill.y)

# Count co-occurrences
co_counts <- co_pairs %>%
  count(skill_a, skill_b, name = "weight", sort = TRUE)

cat("Total unique skill pairs:", nrow(co_counts), "\n")
cat("Top 10 co-occurring pairs:\n")
print(head(co_counts, 10))

# ---- 4. Apply weight threshold -----------------------------------------------
# Threshold rationale: we keep only pairs that co-occur in at least 500 job
# postings. With ~50k jobs and ~4-5 skills each, the median co-occurrence is
# around a few hundred; 500 filters out noise while keeping meaningful
# relationships. Adjust if the dataset size changes significantly.
WEIGHT_THRESHOLD <- 500

edges_filtered <- co_counts %>%
  filter(weight >= WEIGHT_THRESHOLD)

cat("\nEdges after threshold (weight >=", WEIGHT_THRESHOLD, "):",
    nrow(edges_filtered), "\n")

# If the threshold is too aggressive and removes all edges, fall back to top 200
if (nrow(edges_filtered) < 10) {
  cat("Warning: threshold too high, falling back to top 200 pairs\n")
  edges_filtered <- co_counts %>% slice_head(n = 200)
  WEIGHT_THRESHOLD <- min(edges_filtered$weight)
  cat("Adjusted threshold to:", WEIGHT_THRESHOLD, "\n")
}

# ---- 5. Build igraph object for validation -----------------------------------
g <- graph_from_data_frame(edges_filtered, directed = FALSE)

cat("\nNetwork summary:\n")
cat("  Nodes:", vcount(g), "\n")
cat("  Edges:", ecount(g), "\n")
cat("  Density:", round(edge_density(g), 4), "\n")
cat("  Connected components:", components(g)$no, "\n")

# ---- 6. Compute node-level metrics ------------------------------------------
# Total frequency = how many times a skill appears across ALL jobs (not just
# co-occurrence), used for node sizing in the frontend.
node_freq <- skills_long %>%
  count(skill, name = "total_frequency", sort = TRUE)

# Also compute degree centrality from the co-occurrence graph
degree_df <- data.frame(
  skill  = V(g)$name,
  degree = degree(g),
  stringsAsFactors = FALSE
)

# Build the nodes table — only skills present in the filtered network
nodes <- degree_df %>%
  left_join(node_freq, by = "skill") %>%
  mutate(total_frequency = replace_na(total_frequency, 0)) %>%
  arrange(desc(total_frequency))

cat("\n--- Node table (top 15) ---\n")
print(head(nodes, 15))

# ---- 7. Save outputs --------------------------------------------------------
# Edge list CSV
write_csv(edges_filtered, "skill_network_edges.csv")
cat("\n✓ Saved skill_network_edges.csv (", nrow(edges_filtered), "edges )\n")

# Node table CSV
write_csv(nodes, "skill_network_nodes.csv")
cat("✓ Saved skill_network_nodes.csv (", nrow(nodes), "nodes )\n")

# Also save as RDS for quick R consumption
saveRDS(list(edges = edges_filtered, nodes = nodes, threshold = WEIGHT_THRESHOLD),
        "skill_network.rds")

cat("=== 04_skill_network.R complete ===\n")
