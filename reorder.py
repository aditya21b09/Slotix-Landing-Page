import re

with open("index.html", "r") as f:
    content = f.read()

# Define boundaries
def get_block(start_marker, end_marker):
    start_idx = content.find(start_marker)
    if end_marker:
        end_idx = content.find(end_marker, start_idx)
        return content[start_idx:end_idx]
    return content[start_idx:]

head_to_hero = content[:content.find("    <!-- Problem -> Solution Section -->")]
problem = get_block("    <!-- Problem -> Solution Section -->", "    <!-- How It Works Section -->")
how_it_works = get_block("    <!-- How It Works Section -->", "    <!-- App Preview Section -->")
app_preview = get_block("    <!-- App Preview Section -->", "    <!-- Multi-Sport 3D Experience Section -->")
multi_sport = get_block("    <!-- Multi-Sport 3D Experience Section -->", "    <!-- Why SLOTIX Section -->")
why_slotix = get_block("    <!-- Why SLOTIX Section -->", "    <!-- Community Moments -->")
# Skip Community Moments
vendors = get_block("    <!-- For Vendors Section -->", "    <!-- FAQ Section -->")
faq = get_block("    <!-- FAQ Section -->", "    <!-- Community Section -->")
community = get_block("    <!-- Community Section -->", "    <!-- Final CTA -->")
final_cta = get_block("    <!-- Final CTA -->", "    <!-- Floating Social Pill -->")
floating_and_footer = get_block("    <!-- Floating Social Pill -->", None)

new_content = (
    head_to_hero +
    community +
    problem +
    how_it_works +
    app_preview +
    multi_sport +
    why_slotix +
    vendors +
    final_cta +
    faq +
    floating_and_footer
)

with open("index.html", "w") as f:
    f.write(new_content)

print("Reordering successful")
