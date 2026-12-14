const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFolder = './images';
const outputFolder = './output';

if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder);
}

async function compressImages() {
    const files = fs.readdirSync(inputFolder);

    for (const file of files) {

        const inputPath = path.join(inputFolder, file);

        const outputPath = path.join(
            outputFolder,
            path.parse(file).name + '.webp'
        );

        try {
            await sharp(inputPath)
                .resize({
                    width: 1200,
                    withoutEnlargement: true
                })
                .webp({
                    quality: 75,
                    effort: 6
                })
                .toFile(outputPath);

            console.log(`✓ Converted: ${file}`);
        } catch (err) {
            console.log(`✗ Error: ${file}`);
            console.log(err.message);
        }
    }

    console.log('\nAll images processed!');
}

compressImages();