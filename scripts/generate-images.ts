import Replicate from "replicate";
import fs from "fs";
import path from "path";

const replicate = new Replicate();

interface ImageConfig {
  slug: string;
  prompt: string;
}

const imageConfigs: ImageConfig[] = [
  {
    slug: "adoucisseur-d-eau-maison-guide-complet",
    prompt:
      "A modern water softener system installed in a clean utility room of a French house, soft natural lighting, professional photography, clean and bright atmosphere, blue and white tones",
  },
  {
    slug: "eau-calcaire-solutions-traitement",
    prompt:
      "Close-up of crystal clear water flowing from a modern kitchen faucet, droplets sparkling in soft light, clean modern kitchen background, blue tones, professional product photography",
  },
  {
    slug: "entretenir-son-adoucisseur-d-eau",
    prompt:
      "A person checking a water softener salt tank in a clean garage, maintenance tools nearby, warm lighting, professional lifestyle photography, blue and neutral tones",
  },
  {
    slug: "adoucisseur-eau-appartement",
    prompt:
      "A compact water softener unit installed under a modern kitchen sink in a small apartment, space-efficient design, bright clean interior, professional interior photography",
  },
  {
    slug: "adoucisseur-eau-prix-comparatif",
    prompt:
      "Three different water softener units side by side in a showroom, varying sizes, price tags visible, clean white background, professional product comparison photography",
  },
  {
    slug: "poele-a-granules-guide-chauffage",
    prompt:
      "A modern wood pellet stove in an elegant living room with a cozy atmosphere, warm orange glow from the fire, contemporary Scandinavian interior design, professional interior photography",
  },
  {
    slug: "renovation-maison-par-ou-commencer",
    prompt:
      "A beautiful French house renovation in progress, half renovated showing before and after, bright natural lighting, architectural photography, warm earth tones",
  },
  {
    slug: "plomberie-maison-guide-essentiel",
    prompt:
      "Modern plumbing installation with copper pipes and new fixtures in a bathroom, clean professional installation, bright lighting, blue and copper tones, professional photography",
  },
  {
    slug: "climatisation-pompe-a-chaleur-guide",
    prompt:
      "A modern heat pump outdoor unit next to a contemporary French house, garden setting, clean and professional installation, blue sky, architectural photography",
  },
  {
    slug: "adoucisseur-eau-valence-drome",
    prompt:
      "Aerial view of Valence city in Drôme department France with the Rhône river, beautiful landscape, professional drone photography, blue sky and green landscape",
  },
  {
    slug: "qualite-eau-robinet-france",
    prompt:
      "A glass of crystal clear water on a kitchen counter with a water quality test strip, modern French kitchen background, clean bright lighting, professional still life photography",
  },
  {
    slug: "choisir-chauffe-eau-maison",
    prompt:
      "A modern thermodynamic water heater installed in a clean utility room, energy efficient design, professional product photography, white and blue clean atmosphere",
  },
  {
    slug: "adoucisseur-eau-sans-sel",
    prompt:
      "A compact electronic anti-limescale device clamped on a copper water pipe in a clean French utility room, soft natural light, professional product photography, blue and white tones",
  },
  {
    slug: "durete-eau-comment-mesurer",
    prompt:
      "Hands dipping a water hardness test strip into a glass of tap water, color scale card on a kitchen counter, bright clean light, professional close-up photography",
  },
  {
    slug: "economiser-eau-maison",
    prompt:
      "A modern water-saving shower head with gentle water flow in a bright contemporary French bathroom, clean minimalist style, professional interior photography",
  },
  {
    slug: "fuite-eau-maison-detection",
    prompt:
      "Close-up of a small water drip from a pipe joint under a sink with a bucket below, homeowner flashlight beam, realistic home maintenance photography",
  },
  {
    slug: "humidite-maison-solutions",
    prompt:
      "Condensation droplets on the inside of a window in a cozy French living room on a cold morning, dehumidifier nearby, soft light, realistic interior photography",
  },
  {
    slug: "isolation-combles-guide",
    prompt:
      "Thick mineral wool insulation laid between wooden joists in a French house attic, worker knee pads and tools, natural light from a roof window, professional construction photography",
  },
  {
    slug: "pression-eau-maison",
    prompt:
      "A brass water pressure gauge and pressure reducing valve installed on a household water inlet pipe, clean installation, professional plumbing photography",
  },
  {
    slug: "radiateur-electrique-inertie",
    prompt:
      "A modern white electric inertia radiator mounted on a wall in a bright Scandinavian-style living room, warm cozy atmosphere, professional interior photography",
  },
  {
    slug: "robinetterie-mitigeur-guide",
    prompt:
      "A modern chrome single-lever kitchen mixer tap with clear water flowing, stone countertop, bright natural light, professional product photography",
  },
  {
    slug: "sel-adoucisseur-choisir",
    prompt:
      "White salt pellets being poured from a bag into a water softener brine tank, clean utility room, soft lighting, professional lifestyle photography",
  },
  {
    slug: "vmc-ventilation-maison",
    prompt:
      "A white ceiling ventilation extract grille in a modern French bathroom with fresh airy atmosphere, clean minimalist design, professional interior photography",
  },
  {
    slug: "osmoseur-ou-adoucisseur",
    prompt:
      "A compact reverse osmosis water filter system installed under a kitchen sink next to a dedicated drinking water faucet, clean modern kitchen, professional photography",
  },
  {
    slug: "eau-adoucie-potable",
    prompt:
      "A glass of fresh water being filled from a kitchen tap in a bright modern French kitchen, droplets, clean natural light, professional still life photography",
  },
  {
    slug: "analyse-eau-robinet",
    prompt:
      "Laboratory water sample bottles and a water analysis kit on a white table with a tap water glass, clean scientific atmosphere, professional photography",
  },
  {
    slug: "adoucisseur-eau-avantages-inconvenients",
    prompt:
      "A modern water softener next to a washing machine in a tidy laundry room, sparkling clean glassware on a shelf, bright natural light, professional interior photography",
  },
];

async function downloadFile(url: string, destPath: string): Promise<void> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(destPath, buffer);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateImageWithRetry(config: ImageConfig, maxRetries = 3): Promise<boolean> {
  const outputDir = path.join(process.cwd(), "public", "images", "articles");
  fs.mkdirSync(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, `${config.slug}.webp`);

  if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 100) {
    console.log(`[SKIP] ${config.slug} - image already exists`);
    return false;
  }

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    console.log(`[GENERATING] ${config.slug} (attempt ${attempt}/${maxRetries})...`);

    try {
      const output = await replicate.run("black-forest-labs/flux-schnell", {
        input: {
          prompt: config.prompt,
          num_outputs: 1,
          aspect_ratio: "16:9",
          output_format: "webp",
          output_quality: 80,
        },
      });

      const imageUrl = Array.isArray(output) ? output[0] : output;
      const url = String(imageUrl);
      console.log(`  URL: ${url.substring(0, 100)}...`);

      await downloadFile(url, outputPath);
      const size = fs.statSync(outputPath).size;
      if (size < 100) {
        fs.unlinkSync(outputPath);
        throw new Error(`File too small (${size} bytes)`);
      }
      console.log(`[OK] ${config.slug} (${Math.round(size / 1024)}KB)`);
      return true;
    } catch (err: any) {
      const msg = err?.message || String(err);
      console.error(`[ERROR] ${config.slug}: ${msg}`);
      if (fs.existsSync(outputPath) && fs.statSync(outputPath).size === 0) {
        fs.unlinkSync(outputPath);
      }
      if (msg.includes("429") || msg.includes("throttled")) {
        const waitTime = 20000;
        console.log(`  Rate limited, waiting ${waitTime / 1000}s before retry...`);
        await sleep(waitTime);
      } else if (attempt < maxRetries) {
        console.log(`  Retrying in 10s...`);
        await sleep(10000);
      }
    }
  }
  console.error(`[FAILED] ${config.slug} after ${maxRetries} attempts`);
  return true;
}

async function main() {
  console.log("Generating article images via Replicate (Flux Schnell)...\n");

  for (let i = 0; i < imageConfigs.length; i++) {
    const called = await generateImageWithRetry(imageConfigs[i]);
    if (called && i < imageConfigs.length - 1) {
      console.log(`  Waiting 15s before next image...`);
      await sleep(15000);
    }
  }

  console.log("\nDone!");
  const dir = path.join(process.cwd(), "public", "images", "articles");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webp"));
  console.log(`Generated ${files.length}/${imageConfigs.length} images.`);
}

main();
