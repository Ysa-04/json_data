// Downloadt alle album- en artiestfoto's naar de map assets/.
// Gebruik: zet dit bestand in de hoofdmap van je repo json_data en voer uit: node download-images.js
const fs = require("fs");
const path = require("path");

const images = [
  [
    "album-1.jpg",
    "https://upload.wikimedia.org/wikipedia/en/a/a5/SlipknotAntennastoHell.jpg"
  ],
  [
    "album-2.jpg",
    "https://upload.wikimedia.org/wikipedia/en/3/36/5_The_Gray_Chapter_Artwork.jpg"
  ],
  [
    "album-3.jpg",
    "https://upload.wikimedia.org/wikipedia/en/a/a9/All_Hope_is_Gone_%28original%29.jpg"
  ],
  [
    "album-4.jpg",
    "https://upload.wikimedia.org/wikipedia/en/9/92/One_More_Time_by_Aerosmith_and_Yungblud.jpg"
  ],
  [
    "album-5.png",
    "https://upload.wikimedia.org/wikipedia/en/b/b1/Yungblud_-_Idols.png"
  ],
  [
    "album-6.png",
    "https://upload.wikimedia.org/wikipedia/en/9/93/Yungblud_-_Yungblud.png"
  ],
  [
    "album-7.png",
    "https://upload.wikimedia.org/wikipedia/en/0/08/Yungblud_-_Weird%21.png"
  ],
  [
    "album-8.jpg",
    "https://upload.wikimedia.org/wikipedia/en/b/b5/21st_Century_Liability_%28Artwork%29.jpg"
  ],
  [
    "album-9.jpg",
    "https://upload.wikimedia.org/wikipedia/en/2/2a/Linkin_Park_Hybrid_Theory_Album_Cover.jpg"
  ],
  [
    "album-10.jpg",
    "https://upload.wikimedia.org/wikipedia/en/3/3b/LennyKravitz.jpg"
  ],
  [
    "album-11.png",
    "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png"
  ],
  [
    "album-12.jpg",
    "https://upload.wikimedia.org/wikipedia/en/1/11/Michaeljacksondangerous.jpg"
  ],
  [
    "album-13.png",
    "https://upload.wikimedia.org/wikipedia/en/5/51/Michael_Jackson_-_Bad.png"
  ],
  [
    "album-14.jpg",
    "https://upload.wikimedia.org/wikipedia/en/b/b7/Ozzy_-_Ozzmosis_Cover.jpg"
  ],
  [
    "album-15.jpg",
    "https://upload.wikimedia.org/wikipedia/en/2/23/Blizzard_of_ozz.jpg"
  ],
  [
    "album-16.jpg",
    "https://upload.wikimedia.org/wikipedia/en/6/64/SystemofaDownToxicityalbumcover.jpg"
  ],
  [
    "album-17.jpg",
    "https://upload.wikimedia.org/wikipedia/en/8/87/Decades-MIW.jpg"
  ],
  [
    "album-18.jpg",
    "https://upload.wikimedia.org/wikipedia/en/4/44/Slipknot_-_Slipknot2.jpg"
  ],
  [
    "album-19.jpg",
    "https://upload.wikimedia.org/wikipedia/en/1/1d/Slipknot_Iowa.jpg"
  ],
  [
    "album-20.jpg",
    "https://upload.wikimedia.org/wikipedia/en/7/76/Aerosmith_-_Get_Your_Wings.JPG"
  ],
  [
    "album-21.jpg",
    "https://upload.wikimedia.org/wikipedia/en/3/37/Aerosmith_-_Toys_in_the_Attic.jpg"
  ],
  [
    "album-22.jpg",
    "https://upload.wikimedia.org/wikipedia/en/8/87/Aerosmith_-_Rocks.JPG"
  ],
  [
    "album-23.jpg",
    "https://upload.wikimedia.org/wikipedia/en/9/9b/Aerosmith_-_Permanent_Vacation.JPG"
  ],
  [
    "album-24.jpg",
    "https://upload.wikimedia.org/wikipedia/en/2/20/Aerosmith_Pump.jpg"
  ],
  [
    "album-25.jpg",
    "https://upload.wikimedia.org/wikipedia/en/0/0c/Linkin_Park_Meteora_Album_Cover.jpg"
  ],
  [
    "album-26.jpg",
    "https://upload.wikimedia.org/wikipedia/en/7/7a/Minutes_to_Midnight_cover.jpg"
  ],
  [
    "album-27.jpg",
    "https://upload.wikimedia.org/wikipedia/en/a/af/A_Thousand_Suns_Cover2.jpg"
  ],
  [
    "album-28.png",
    "https://upload.wikimedia.org/wikipedia/en/9/90/Linkin_Park_-_From_Zero.png"
  ],
  [
    "album-29.jpg",
    "https://upload.wikimedia.org/wikipedia/en/0/03/Lenny_Kravitz-Let_Love_Rule_%28album_cover%29.jpg"
  ],
  [
    "album-30.jpg",
    "https://upload.wikimedia.org/wikipedia/en/8/88/Lenny_Kravitz-Mama_Said_%28album_cover%29.jpg"
  ],
  [
    "album-31.gif",
    "https://upload.wikimedia.org/wikipedia/en/0/0f/Lenny_Kravitz-Are_You_Gonna_Go_My_Way.gif"
  ],
  [
    "album-32.jpg",
    "https://upload.wikimedia.org/wikipedia/en/5/53/Lenny_Kravitz_Circus_album_cover.jpg"
  ],
  [
    "album-33.jpg",
    "https://upload.wikimedia.org/wikipedia/en/f/f6/Off_the_wall.jpg"
  ],
  [
    "album-34.jpg",
    "https://upload.wikimedia.org/wikipedia/en/3/35/MJ-HIStory.jpg"
  ],
  [
    "album-35.jpg",
    "https://upload.wikimedia.org/wikipedia/en/4/44/Ozzy_Osbourne_Diary_of_a_Madman.jpg"
  ],
  [
    "album-36.jpg",
    "https://upload.wikimedia.org/wikipedia/en/3/35/Ozzy_Osbourne_-_No_More_Tears.JPG"
  ],
  [
    "album-37.jpg",
    "https://upload.wikimedia.org/wikipedia/en/5/59/OzzyOsbournePatientNumber9.jpg"
  ],
  [
    "album-38.jpg",
    "https://upload.wikimedia.org/wikipedia/en/b/bc/System_of_a_down.jpg"
  ],
  [
    "album-39.png",
    "https://upload.wikimedia.org/wikipedia/commons/4/45/StealThisAlbum.png"
  ],
  [
    "album-40.jpg",
    "https://upload.wikimedia.org/wikipedia/en/0/02/Mezmerize-LP.jpg"
  ],
  [
    "album-41.jpg",
    "https://upload.wikimedia.org/wikipedia/en/9/9a/System_Of_A_Down-Hypnotize.jpg"
  ],
  [
    "album-42.jpg",
    "https://upload.wikimedia.org/wikipedia/en/d/da/Motionless_in_white_infamous.jpg"
  ],
  [
    "album-43.jpg",
    "https://upload.wikimedia.org/wikipedia/en/e/ea/Motionless_in_white_reincarnate.jpg"
  ],
  [
    "album-44.jpg",
    "https://upload.wikimedia.org/wikipedia/en/b/b1/DisguiseMIWcover.jpg"
  ],
  [
    "album-45.jpg",
    "https://upload.wikimedia.org/wikipedia/en/f/f0/MIWScoring.jpg"
  ],
  [
    "artist-1.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/c/c2/Slipknot_performing_live_in_the_O2_Arena_on_December_21%2C_2024_-_Pic_1_%28cropped%29.jpg"
  ],
  [
    "artist-2.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/b/b4/Yungblud_2019_by_Glenn_Francis_%283x4_cropped%29.jpg"
  ],
  [
    "artist-3.png",
    "https://upload.wikimedia.org/wikipedia/commons/e/e7/Aerosmith_member.png"
  ],
  [
    "artist-4.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/d8/Linkin_Park_-_From_Zero_Lead_Press_Photo_-_James_Minchin_III.jpg"
  ],
  [
    "artist-5.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/9e/Untold_2024_-_Lenny_Kravitz_56.jpg"
  ],
  [
    "artist-6.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/b/b9/Michael_Jackson_1983_%283x4_cropped%29_%28contrast%29.jpg"
  ],
  [
    "artist-7.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/3/3b/Ozzy_Osbourne_in_1970_%28medium-sized_crop%29.jpg"
  ],
  [
    "artist-8.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/b/be/System_of_a_Down_live_in_Mexico_2026.jpg"
  ],
  [
    "artist-9.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/ec/Motionless_in_White_-_Rock_am_Ring_2017-AL2878.jpg"
  ]
];

async function main() {
  const dir = path.join(__dirname, "assets");
  fs.mkdirSync(dir, { recursive: true });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let failed = 0;
  for (const [name, url] of images) {
    if (fs.existsSync(path.join(dir, name))) { console.log("al aanwezig", name); continue; }
    let done = false;
    for (let attempt = 1; attempt <= 6 && !done; attempt++) {
      const res = await fetch(url, { headers: { "User-Agent": "GrooveVault-schoolproject/1.0 (student project)" } });
      if (res.ok) {
        fs.writeFileSync(path.join(dir, name), Buffer.from(await res.arrayBuffer()));
        console.log("ok", name);
        done = true;
      } else {
        const wait = Number(res.headers.get("retry-after")) * 1000 || attempt * 15000;
        console.log("poging", attempt, name, res.status, "wacht", wait / 1000, "s");
        await sleep(wait);
      }
    }
    if (!done) failed++;
    await sleep(3000);
  }
  if (failed) { console.log("MISLUKT:", failed); process.exitCode = 1; }
}
main();
