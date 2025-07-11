# Code for Logo, use in RStudio in the console, copy and paste (remove annotate and lower dpi for favicon)
# --- Load Libraries ---
library(hexSticker)
library(ggplot2)
library(dplyr)

# --- Define Colors ---
green_shades <- c("#E5F5E0", "#C7E9C0", "#A1D99B", "#74C476", "#41AB5D", "#238B45")
text_color <- "#27262C"
outer_border_color <- "#333333"

# --- Hexagon Coordinates (radius = 1, centered at 0,0) ---
# *** UPDATED COORDINATES FOR POINTY-TOP HEXAGON ***
# These vertices define a hexagon rotated 30 degrees compared to the flat-top version,
# resulting in points at the top and bottom.
hex_radius <- 1
center_x <- 0
center_y <- 0
hex_vertices <- data.frame(
  x = center_x + hex_radius * c(0, sqrt(3)/2, sqrt(3)/2, 0, -sqrt(3)/2, -sqrt(3)/2),
  y = center_y + hex_radius * c(1, 0.5, -0.5, -1, -0.5, 0.5)
)

# --- Create Data Frame for the 6 Triangles ---
# Logic remains the same: each triangle connects Center, Vertex i, Vertex i+1.
# The shape they tile is now determined by the new hex_vertices.
triangle_data_list <- list()
num_vertices <- nrow(hex_vertices)
for (i in 1:num_vertices) {
  v_current <- hex_vertices[i, ]
  v_next <- hex_vertices[ifelse(i == num_vertices, 1, i + 1), ]
  triangle_data_list[[i]] <- data.frame(
    tri_id = as.factor(i),
    x = c(center_x, v_current$x, v_next$x),
    y = c(center_y, v_current$y, v_next$y)
  )
}
all_triangles <- bind_rows(triangle_data_list)

# --- Create ggplot Object with POINTY-TOP Shaded Green Triangles ---
# The ggplot object now renders triangles that tile a pointy-top hexagon.
segmented_green_plot_pointy <- ggplot(all_triangles, aes(x = x, y = y)) +
  geom_polygon(aes(group = tri_id, fill = tri_id), color = NA) + # Draw the 6 triangles
  scale_fill_manual(values = green_shades) + # Assign colors
    annotate("text", x = center_x, y = center_y, label = "AGL", color = text_color,
           size = 55, fontface = "bold", family = "sans") + # <-- Increased size

  coord_fixed(ratio = 1) + # Maintain aspect ratio
  theme_void() +
  theme(panel.border = element_blank(),
        legend.position = "none")

# --- Generate Hex Sticker - Assuming Outer Border is Pointy-Topped ---
sticker(
  # Use the NEW subplot with pointy-top triangles
  subplot = segmented_green_plot_pointy,
  package = "",

  # Use scaling settings for full coverage (from previous step)
  s_x = 1.0,
  s_y = 1.0,
  s_width = 2.0, # Keep slightly larger scale for full coverage
  s_height = 2.0,

  # Use transparent fill (from previous step)
  h_fill = NA,
  h_color = outer_border_color, # Outer border color

  # Settings for smaller size (favicon base)
  h_size = 0, # Thin border
  dpi = 300,     # Lower DPI

  filename = "base.png", # New filename
)

# --- Confirmation ---
print(paste(" base saved as:", file.path(getwd(), "base.png")))
