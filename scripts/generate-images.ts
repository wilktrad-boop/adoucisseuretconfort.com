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

async function generateImageWithRetry(config: ImageConfig, maxRetries = 3) {
  const outputDir = path.join(process.cwd(), "public", "images", "articles");
  fs.mkdirSync(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, `${config.slug}.webp`);

  if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 100) {
    console.log(`[SKIP] ${config.slug} - image already exists`);
    return;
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
      return;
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
}

async function main() {
  console.log("Generating article images via Replicate (Flux Schnell)...\n");

  for (let i = 0; i < imageConfigs.length; i++) {
    await generateImageWithRetry(imageConfigs[i]);
    if (i < imageConfigs.length - 1) {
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
