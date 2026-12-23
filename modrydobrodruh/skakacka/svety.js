'use strict';
// =====================================================================
// SVĚTY SKÁKAČKY – 64 biomů (stejné jako ve Výpravě s kartami)
// Načítá se po hra.js; data biomů, skládání tratí, dekorace a počasí.
// =====================================================================
const BIOM_REGIONS = [
  {id: 'louky', name: 'Louky a lesy'},
  {id: 'snih', name: 'Tajgy a sníh'},
  {id: 'voda', name: 'Voda a pobřeží'},
  {id: 'teplo', name: 'Teplé kraje'},
  {id: 'hory', name: 'Hory'},
  {id: 'jeskyne', name: 'Jeskyně'},
  {id: 'nether', name: 'Nether'},
  {id: 'end', name: 'End'},
];
const BIOMES = [
  // Louky a lesy
  {id: 'plains', name: 'Planiny', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8fcbef', '#e6f4f2'], fog: '#dcefe9', far: 'hills', trees: ['oak'], decor: {tallGrass: 6, flower: 3, tree: 1, bush: 1}},
  {id: 'sunflower_plains', name: 'Slunečnicové planiny', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8fcbef', '#eef6e6'], fog: '#e0efe0', far: 'hills', trees: ['oak'], decor: {sunflower: 6, tallGrass: 4, flower: 2, tree: 1}},
  {id: 'meadow', name: 'Louka', region: 'louky', P: {ground: 'grass:#9ad46a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#94c8f0', '#eaf4f4'], fog: '#e2f0ec', far: 'mountains', trees: ['birch'], decor: {flower: 7, tallGrass: 5, tree: 0.5}},
  {id: 'forest', name: 'Les', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8fcbef', '#e6f4f2'], fog: '#d6ebe2', far: 'hills', trees: ['oak', 'birch'], decor: {tree: 6, bush: 3, flower: 2, mushroom: 1}},
  {id: 'flower_forest', name: 'Květinový les', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#94ccef', '#f0f4ee'], fog: '#e2eee6', far: 'hills', trees: ['oak', 'birch'], decor: {flower: 9, tree: 4, bush: 1}},
  {id: 'birch_forest', name: 'Březový les', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#7cc15a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#9ad0f0', '#eef6f0'], fog: '#e0eee6', far: 'hills', trees: ['birch'], decor: {tree: 6, tallGrass: 3, flower: 2}},
  {id: 'old_growth_birch_forest', name: 'Prastarý březový les', region: 'louky', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#7cc15a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#9ad0f0', '#eef6f0'], fog: '#dcebe2', far: 'hills', trees: ['tallBirch'], decor: {tree: 7, tallGrass: 3, flower: 1}},
  {id: 'cherry_grove', name: 'Třešňový háj', region: 'louky', P: {ground: 'grass:#8cd06a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#5a3a3e', leaves: 'leaves:#f2a6c8', leaves2: 'leaves:#f7c2da', liquid: 'water:#5aa9e6'}, sky: ['#a8c8f0', '#f6eaf0'], fog: '#f0e2ea', weather: 'petals', far: 'mountains', trees: ['cherry'], decor: {tree: 5, flower: 4, tallGrass: 2}},
  {id: 'dark_forest', name: 'Tmavý les', region: 'louky', P: {ground: 'grass:#5e9a46', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#4a3020', leaves: 'leaves:#3f7a35', leaves2: 'leaves:#4a8a3a', liquid: 'water:#5aa9e6'}, sky: ['#6f9ab8', '#b8c8c0'], fog: '#9fb59a', light: 0.7, far: 'hills', trees: ['darkOak', 'darkOak', 'bigMushRed', 'bigMushBrown'], decor: {tree: 7, mushroom: 3, bush: 2}},
  {id: 'pale_garden', name: 'Bledá zahrada', region: 'louky', P: {ground: 'grass:#9aa59a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#d8d2c8', leaves: 'leaves:#c9d0c4', leaves2: 'leaves:#b0b8ac', liquid: 'water:#5aa9e6'}, sky: ['#b8c0c4', '#e4e6e2'], fog: '#d0d4d0', light: 0.75, far: 'hills', trees: ['pale'], decor: {tree: 6, moss: 3, tallGrass: 1}},
  // Tajgy a sníh
  {id: 'taiga', name: 'Tajga', region: 'snih', P: {ground: 'grass:#7aa85a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#5a3a24', leaves: 'leaves:#2f6a4a', leaves2: 'leaves:#3a7a52', liquid: 'water:#5aa9e6'}, sky: ['#8cbce0', '#e2eef0'], fog: '#d6e4e6', far: 'mountains', trees: ['spruce'], decor: {tree: 6, bush: 2, rock: 1, flower: 1}},
  {id: 'old_growth_spruce_taiga', name: 'Prastará smrková tajga', region: 'snih', P: {ground: 'spots:#7a5a3a:#5a4028', road: 'dirt:#c09060', rock: 'stone:#8f9a88', rock2: 'cobble:#8f939a', wood: 'bark:#4a3020', leaves: 'leaves:#2a5e42', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#86b6dc', '#dde9ec'], fog: '#cfdcdc', far: 'mountains', trees: ['spruce:1.6'], decor: {tree: 6, boulder: 1, rock: 2, mushroom: 1}},
  {id: 'old_growth_pine_taiga', name: 'Prastará borová tajga', region: 'snih', P: {ground: 'spots:#7a5a3a:#5a4028', road: 'dirt:#c09060', rock: 'mossy', rock2: 'cobble:#8f939a', wood: 'bark:#6a4428', leaves: 'leaves:#2f6a4a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#86b6dc', '#dde9ec'], fog: '#cfdcdc', far: 'mountains', trees: ['pine:1.6'], decor: {tree: 6, boulder: 2, rock: 2}},
  {id: 'snowy_taiga', name: 'Zasněžená tajga', region: 'snih', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#a8c4e0', '#eef2f6'], fog: '#e6ecf2', weather: 'snow', far: 'mountains', trees: ['snowSpruce'], decor: {tree: 6, snowRock: 2}},
  {id: 'snowy_plains', name: 'Zasněžené planiny', region: 'snih', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#b0cce6', '#f2f4f8'], fog: '#eaeef4', weather: 'snow', far: 'hills', trees: ['snowSpruce'], decor: {snowRock: 3, tree: 1, tallGrass: 0}},
  {id: 'ice_spikes', name: 'Ledové bodce', region: 'snih', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'ice:#a8d4f2', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#a0c4ea', '#eef4fa'], fog: '#e2ecf6', weather: 'snow', far: 'spikes', trees: ['snowSpruce'], decor: {iceSpike: 6, snowRock: 1}},
  {id: 'grove', name: 'Háj', region: 'snih', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#a8c4e0', '#eef2f6'], fog: '#e6ecf2', weather: 'snow', far: 'mountains', trees: ['snowSpruce'], decor: {tree: 8, snowRock: 1}},
  {id: 'snowy_slopes', name: 'Zasněžené svahy', region: 'snih', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'ice:#b8dcf4', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#9cbce0', '#eef2f8'], fog: '#e2e8f0', weather: 'snow', far: 'mountains', trees: ['snowSpruce'], decor: {snowRock: 4, iceSpike: 1, tree: 1}},
  // Voda a pobřeží
  {id: 'river', name: 'Řeka', region: 'voda', P: {ground: 'grass:#8fca5c', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8fcbef', '#e6f4f2'], fog: '#dcefe9', mode: 'shore', far: 'hills', trees: ['oak', 'birch'], decor: {tree: 3, tallGrass: 4, flower: 2}, water: {lilyPad: 4}},
  {id: 'frozen_river', name: 'Zamrzlá řeka', region: 'voda', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#a8c4e0', '#eef2f6'], fog: '#e6ecf2', mode: 'shore', weather: 'snow', far: 'mountains', trees: ['snowSpruce'], decor: {tree: 3, snowRock: 2}, water: {iceberg: 2}},
  {id: 'beach', name: 'Pláž', region: 'voda', P: {ground: 'sand:#efd79a', road: 'sand:#e3c27e', rock: 'bands:#d9b16e:#a97f45', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#3ab0dc'}, sky: ['#7cc4f0', '#f0f6ee'], fog: '#e6f2ee', mode: 'shore', far: 'none', trees: [], decor: {dune: 3, deadBush: 1, rock: 1}, water: {island: 1}},
  {id: 'snowy_beach', name: 'Zasněžená pláž', region: 'voda', P: {ground: 'snow:#f2f6fb', road: 'sand:#e8e0c8', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#a8c4e0', '#eef2f6'], fog: '#e6ecf2', mode: 'shore', weather: 'snow', far: 'none', trees: ['snowSpruce'], decor: {snowRock: 3, tree: 1}, water: {iceberg: 1}},
  {id: 'stony_shore', name: 'Kamenité pobřeží', region: 'voda', P: {ground: 'stone:#b0b4b8', road: 'cobble:#8f939a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#8cbce4', '#e8f0f2'], fog: '#dce6ea', mode: 'shore', far: 'mountains', trees: [], decor: {boulder: 3, rock: 4}, water: {island: 1}},
  {id: 'warm_ocean', name: 'Teplý oceán', region: 'voda', P: {ground: 'sand:#efd79a', road: 'planks:#c8a06a', rock: 'spots:#e86a8a:#f2a0b8', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#3fc6d8'}, sky: ['#6cc4f0', '#f2f8ee'], fog: '#dff2f0', mode: 'water', far: 'none', trees: [], decor: {}, water: {coral: 6, island: 1}},
  {id: 'lukewarm_ocean', name: 'Vlažný oceán', region: 'voda', P: {ground: 'sand:#efd79a', road: 'planks:#c8a06a', rock: 'bands:#d9b16e:#a97f45', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#3aaad8'}, sky: ['#74c0f0', '#eef6f2'], fog: '#dcf0f2', mode: 'water', far: 'none', trees: [], decor: {}, water: {island: 2, kelp: 3, coral: 1}},
  {id: 'deep_lukewarm_ocean', name: 'Hluboký vlažný oceán', region: 'voda', P: {ground: 'sand:#efd79a', road: 'planks:#b8905a', rock: 'bands:#d9b16e:#a97f45', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#2a8ac4'}, sky: ['#6cb4e8', '#e6f0f2'], fog: '#cfe4ee', mode: 'water', far: 'none', trees: [], decor: {}, water: {kelp: 5, island: 1}},
  {id: 'ocean', name: 'Oceán', region: 'voda', P: {ground: 'stone:#b0b4b8', road: 'planks:#b8905a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#3a8ad8'}, sky: ['#7cb8ec', '#e8f0f4'], fog: '#d6e6f0', mode: 'water', far: 'none', trees: [], decor: {}, water: {island: 3, kelp: 3}},
  {id: 'deep_ocean', name: 'Hluboký oceán', region: 'voda', P: {ground: 'stone:#b0b4b8', road: 'planks:#a8804a', rock: 'stone:#5aa89a', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#2a64b0'}, sky: ['#6ca8e0', '#dee8f0'], fog: '#c8dcea', mode: 'water', far: 'none', trees: [], decor: {}, water: {kelp: 4, ruins: 2}},
  {id: 'cold_ocean', name: 'Studený oceán', region: 'voda', P: {ground: 'stone:#b0b4b8', road: 'planks:#a8804a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#3a74c0'}, sky: ['#8cb4e0', '#e6eef4'], fog: '#d6e2ec', mode: 'water', far: 'none', trees: [], decor: {}, water: {island: 3, kelp: 1}},
  {id: 'deep_cold_ocean', name: 'Hluboký studený oceán', region: 'voda', P: {ground: 'stone:#b0b4b8', road: 'planks:#98703e', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#2a58a0'}, sky: ['#84a8d8', '#e0e8f0'], fog: '#ccd8e6', mode: 'water', far: 'none', trees: [], decor: {}, water: {island: 2, ruins: 1}},
  {id: 'frozen_ocean', name: 'Zamrzlý oceán', region: 'voda', P: {ground: 'snow:#f2f6fb', road: 'planks:#a8804a', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#5a8ec8'}, sky: ['#a8c4e0', '#eef2f6'], fog: '#e6ecf2', mode: 'water', weather: 'snow', far: 'none', trees: [], decor: {}, water: {iceberg: 5}},
  {id: 'deep_frozen_ocean', name: 'Hluboký zamrzlý oceán', region: 'voda', P: {ground: 'snow:#f2f6fb', road: 'planks:#98703e', rock: 'stone:#a8b0b8', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#3a6aa8'}, sky: ['#9cb8d8', '#e8eef4'], fog: '#dce4ee', mode: 'water', weather: 'snow', far: 'none', trees: [], decor: {}, water: {iceberg: 7}},
  {id: 'mushroom_fields', name: 'Houbová pole', region: 'voda', P: {ground: 'spots:#8a7a8a:#b5a8b5', road: 'dirt:#8a6a58', rock: 'stone:#9a9aa2', rock2: 'cobble:#8f939a', wood: 'bark:#8a5a33', leaves: 'leaves:#5aa646', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8cbce8', '#efe6f0'], fog: '#e6dcea', far: 'hills', trees: ['bigMushRed', 'bigMushBrown'], decor: {tree: 4, mushroom: 5}},
  // Teplé kraje
  {id: 'savanna', name: 'Savana', region: 'teplo', P: {ground: 'grass:#b5b65a', road: 'dirt:#b8885a', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#9a6a4a', leaves: 'leaves:#8aa83a', leaves2: 'leaves:#9ab84a', liquid: 'water:#5aa9e6'}, sky: ['#8cc4ec', '#f6efd6'], fog: '#efe6cc', far: 'hills', trees: ['acacia'], decor: {tree: 3, tallGrass: 6}},
  {id: 'savanna_plateau', name: 'Savanová plošina', region: 'teplo', P: {ground: 'grass:#b5b65a', road: 'dirt:#b8885a', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#9a6a4a', leaves: 'leaves:#8aa83a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#8cc4ec', '#f6efd6'], fog: '#efe6cc', far: 'mesas', trees: ['acacia'], decor: {tree: 3, tallGrass: 5, rock: 1}},
  {id: 'windswept_savanna', name: 'Větrná savana', region: 'teplo', P: {ground: 'grass:#a8a85a', road: 'dirt:#a87a50', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#9a6a4a', leaves: 'leaves:#8aa83a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#90c0e8', '#f2ecd8'], fog: '#e8e0cc', weather: 'wind', far: 'mountains', trees: ['acacia'], decor: {tree: 2, tallGrass: 4, rock: 3}},
  {id: 'desert', name: 'Poušť', region: 'teplo', P: {ground: 'sand:#efd79a', road: 'sand:#e3c27e', rock: 'bands:#d9b16e:#a97f45', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#4ab0d8'}, sky: ['#f2c98a', '#fbeed2'], fog: '#f7e6c4', far: 'mesas', trees: ['cactus'], decor: {cactus: 4, deadBush: 3, dune: 2, rock: 1}},
  {id: 'badlands', name: 'Pustina', region: 'teplo', P: {ground: 'bands:#c8703a:#e8b080', road: 'sand:#d0783a', rock: 'bands:#b85a30:#f0d0a0', rock2: 'bands:#a84a28:#e0b088', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#4ab0d8'}, sky: ['#e8b080', '#fbe6cc'], fog: '#f2d6b6', far: 'mesas', trees: ['cactus'], decor: {pillar: 3, deadBush: 3, cactus: 1}},
  {id: 'eroded_badlands', name: 'Erodovaná pustina', region: 'teplo', P: {ground: 'bands:#c8703a:#e8b080', road: 'sand:#d0783a', rock: 'bands:#b85a30:#f0d0a0', rock2: 'bands:#a84a28:#e0b088', wood: 'bark:#8a5a33', leaves: 'leaves:#6dbb54', leaves2: 'cactus:#5f9e4f', liquid: 'water:#4ab0d8'}, sky: ['#e8a878', '#fbe2c8'], fog: '#f0d2b0', far: 'mesas', trees: ['cactus'], decor: {pillar: 7, deadBush: 2}},
  {id: 'wooded_badlands', name: 'Zalesněná pustina', region: 'teplo', P: {ground: 'bands:#c8703a:#e8b080', road: 'sand:#d0783a', rock: 'bands:#b85a30:#f0d0a0', rock2: 'bands:#d9b16e:#a97f45', wood: 'bark:#8a5a33', leaves: 'leaves:#6a9a3a', leaves2: 'cactus:#5f9e4f', liquid: 'water:#4ab0d8'}, sky: ['#e8b080', '#fbe6cc'], fog: '#f2d6b6', far: 'mesas', trees: ['oak:.8'], decor: {tree: 3, pillar: 3, deadBush: 2}},
  {id: 'jungle', name: 'Džungle', region: 'teplo', P: {ground: 'grass:#4fae3e', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#7a5a2a', leaves: 'leaves:#3f9a3a', leaves2: 'leaves:#58b048', liquid: 'water:#5aa9e6'}, sky: ['#80c4e8', '#e4f2e2'], fog: '#cfe6cc', light: 0.9, far: 'hills', trees: ['jungle'], decor: {tree: 6, bush: 5, flower: 1}},
  {id: 'sparse_jungle', name: 'Řídká džungle', region: 'teplo', P: {ground: 'grass:#5ab448', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#7a5a2a', leaves: 'leaves:#3f9a3a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#80c4e8', '#e8f4e6'], fog: '#d6eccf', far: 'hills', trees: ['jungle:.7'], decor: {tree: 3, bush: 4, tallGrass: 3}},
  {id: 'bamboo_jungle', name: 'Bambusová džungle', region: 'teplo', P: {ground: 'grass:#58b04a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#7a5a2a', leaves: 'leaves:#3f9a3a', leaves2: 'leaves:#6dbb54', liquid: 'water:#5aa9e6'}, sky: ['#80c4e8', '#e4f2e2'], fog: '#cfe6cc', far: 'hills', trees: ['jungle', 'bamboo'], decor: {bamboo: 7, tree: 2, bush: 2}},
  {id: 'swamp', name: 'Bažina', region: 'teplo', P: {ground: 'grass:#6a8a4a', road: 'dirt:#c09060', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#5a4430', leaves: 'leaves:#4a6a34', leaves2: 'leaves:#5a7a3a', liquid: 'water:#4a7a5a'}, sky: ['#8aa8b8', '#d8e0d4'], fog: '#a8b89a', light: 0.85, far: 'hills', trees: ['swampOak'], decor: {tree: 4, mushroom: 2, bush: 2}},
  {id: 'mangrove_swamp', name: 'Mangrovová bažina', region: 'teplo', P: {ground: 'mud:#6a5040', road: 'planks:#8a5a48', rock: 'stone:#a3a8ad', rock2: 'cobble:#8f939a', wood: 'bark:#7a3a30', leaves: 'leaves:#5a8a3a', leaves2: 'leaves:#6dbb54', liquid: 'water:#4a7a6a'}, sky: ['#8aa8b8', '#d8e0d4'], fog: '#a8b8a0', light: 0.85, far: 'hills', trees: ['mangrove'], decor: {tree: 5, bush: 2}},
  // Hory
  {id: 'windswept_hills', name: 'Větrné kopce', region: 'hory', P: {ground: 'grass:#7ab06a', road: 'cobble:#8f939a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#8cbce4', '#e8f0f2'], fog: '#dce6ea', weather: 'wind', far: 'mountains', trees: ['spruce'], decor: {rock: 3, boulder: 2, tree: 1, tallGrass: 2}},
  {id: 'windswept_gravelly_hills', name: 'Větrné štěrkové kopce', region: 'hory', P: {ground: 'sand:#9a9890', road: 'cobble:#7d8288', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#8cb4dc', '#e4ecf0'], fog: '#d6e0e6', weather: 'wind', far: 'mountains', trees: ['spruce'], decor: {rock: 4, boulder: 3, tree: 1}},
  {id: 'windswept_forest', name: 'Větrný les', region: 'hory', P: {ground: 'grass:#6aa05a', road: 'cobble:#8f939a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#3a7a4a', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#8cbce4', '#e8f0f2'], fog: '#d8e4e6', weather: 'wind', far: 'mountains', trees: ['spruce', 'oak'], decor: {tree: 5, rock: 2, boulder: 1}},
  {id: 'stony_peaks', name: 'Kamenité štíty', region: 'hory', P: {ground: 'bands:#c0b8b0:#a8a098', road: 'cobble:#8f939a', rock: 'stone:#9aa0a6', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#88b4e0', '#e6eef4'], fog: '#d8e2ea', far: 'mountains', trees: [], decor: {boulder: 3, rock: 4}},
  {id: 'jagged_peaks', name: 'Rozeklané štíty', region: 'hory', P: {ground: 'snow:#f2f6fb', road: 'plain:#d3dbe4', rock: 'stone:#9aa0a6', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#84acdc', '#eaf0f6'], fog: '#dfe6ee', weather: 'snow', far: 'spikes', trees: [], decor: {snowRock: 4, iceSpike: 1, boulder: 1}},
  {id: 'frozen_peaks', name: 'Zamrzlé štíty', region: 'hory', P: {ground: 'ice:#b8dcf4', road: 'snow:#eef2f8', rock: 'ice:#9ccdf0', rock2: 'ice:#a8d4f2', wood: 'bark:#6a4a30', leaves: 'leaves:#2f6a4a', leaves2: 'snow:#f2f6fb', liquid: 'water:#6aa8d8'}, sky: ['#88b0dc', '#eef4fa'], fog: '#e2ebf4', weather: 'snow', far: 'spikes', trees: [], decor: {iceSpike: 3, snowRock: 3}},
  // Jeskyně
  {id: 'dripstone_caves', name: 'Krápníkové jeskyně', region: 'jeskyne', P: {ground: 'stone:#8a7a6a', road: 'cobble:#7a7068', rock: 'bands:#9a8270:#7a6454', rock2: 'cobble:#6a6058', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#2a2420', '#4a4038'], fog: '#3a322a', light: 0.6, ceiling: 'stone:#6a5e52', far: 'none', trees: [], decor: {stalagmite: 5, rock: 2}},
  {id: 'lush_caves', name: 'Svěží jeskyně', region: 'jeskyne', P: {ground: 'grass:#5ab04a', road: 'plain:#7a8a5a', rock: 'stone:#8a9a8a', rock2: 'cobble:#7d8288', wood: 'bark:#6a4a30', leaves: 'leaves:#5aa046', leaves2: 'leaves:#e8a8c8', liquid: 'water:#5a9ad8'}, sky: ['#203028', '#3a5040'], fog: '#2e4234', light: 0.7, ceiling: 'stone:#5a6a5a', weather: 'spores', far: 'none', trees: ['azalea'], decor: {tree: 3, moss: 3, glowBerry: 3}},
  {id: 'deep_dark', name: 'Temná hlubina', region: 'jeskyne', P: {ground: 'spots:#1f2a30:#2a8a8a', road: 'cobble:#3a3e44', rock: 'stone:#4a4e56', rock2: 'cobble:#34383e', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'water:#5a9ad8'}, sky: ['#05080a', '#121a1e'], fog: '#0e1418', light: 0.45, ceiling: 'stone:#2a2e34', weather: 'spores', far: 'none', trees: [], decor: {sculk: 5, rock: 2}},
  // Nether
  {id: 'nether_wastes', name: 'Netherské pustiny', region: 'nether', P: {ground: 'spots:#8a3a34:#6a2a26', road: 'bands:#5a2a28:#4a2220', rock: 'spots:#7a3430:#5a2420', rock2: 'cobble:#5a2a28', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'lava'}, sky: ['#3a0e0a', '#7a2a1a'], fog: '#6a2216', light: 0.8, lightColor: '#ffb090', weather: 'ash', far: 'cliffs', trees: [], decor: {rock: 3, glowstone: 2, lavaPool: 1, fire: 1}},
  {id: 'soul_sand_valley', name: 'Údolí duší', region: 'nether', P: {ground: 'sand:#5a4636', road: 'dirt:#4a3a2e', rock: 'bands:#6a6a72:#4a4a52', rock2: 'cobble:#4a4040', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'lava'}, sky: ['#1a2a30', '#3a5a60'], fog: '#2a4a50', light: 0.75, lightColor: '#a0e0f0', weather: 'ash', far: 'cliffs', trees: [], decor: {soulFire: 3, fossil: 1, basalt: 2}},
  {id: 'crimson_forest', name: 'Karmínový les', region: 'nether', P: {ground: 'spots:#9a2a2a:#6a1a1a', road: 'bands:#5a2a28:#4a2220', rock: 'spots:#7a3430:#5a2420', rock2: 'cobble:#7d8288', wood: 'bark:#7a2a3a', leaves: 'glow:#b82a2a', leaves2: 'glow:#f2a040', liquid: 'lava'}, sky: ['#3a0a0a', '#7a1a14'], fog: '#7a1a14', light: 0.8, lightColor: '#ffa090', weather: 'ash', far: 'cliffs', trees: ['crimson'], decor: {tree: 5, fungus: 3}},
  {id: 'warped_forest', name: 'Pokřivený les', region: 'nether', P: {ground: 'spots:#1a7a7a:#2a5a5a', road: 'bands:#2a3a3a:#1e2a2a', rock: 'spots:#5a3a4a:#3a2a34', rock2: 'cobble:#7d8288', wood: 'bark:#3a5a6a', leaves: 'glow:#1aa8a0', leaves2: 'glow:#f2a040', liquid: 'lava'}, sky: ['#0e1a2a', '#1a3a3a'], fog: '#1a3a3a', light: 0.8, lightColor: '#90e0e0', weather: 'spores', far: 'cliffs', trees: ['warped'], decor: {tree: 5, fungus: 3}},
  {id: 'basalt_deltas', name: 'Čedičové delty', region: 'nether', P: {ground: 'bands:#4a4a4e:#3a3a3e', road: 'cobble:#3a3a40', rock: 'bands:#5a5a60:#3e3e44', rock2: 'cobble:#2e2e34', wood: 'bark:#6a4a30', leaves: 'leaves:#2f7a52', leaves2: 'leaves:#3f8a5a', liquid: 'lava'}, sky: ['#2a2a2e', '#5a5a5e'], fog: '#5a5a5e', light: 0.75, weather: 'ash', far: 'cliffs', trees: [], decor: {basalt: 6, lavaPool: 2}},
  // End
  {id: 'the_end', name: 'End', region: 'end', P: {ground: 'spots:#e8e4b0:#d0cc98', road: 'bands:#b88ab8:#a070a0', rock: 'spots:#e0dca8:#c8c490', rock2: 'plain:#2a1a3a', wood: 'bark:#7a5a8a', leaves: 'leaves:#9a6aa8', leaves2: 'leaves:#3f8a5a', liquid: 'void'}, sky: ['#0a0614', '#2a1a3a'], fog: '#1a1028', light: 0.75, lightColor: '#d8c0ff', stars: true, weather: 'end', far: 'pillars', trees: ['chorus'], decor: {chorus: 2, endRock: 3}},
  {id: 'end_highlands', name: 'Endská vysočina', region: 'end', P: {ground: 'spots:#e8e4b0:#d0cc98', road: 'bands:#b88ab8:#a070a0', rock: 'spots:#e0dca8:#c8c490', rock2: 'plain:#2a1a3a', wood: 'bark:#7a5a8a', leaves: 'leaves:#9a6aa8', leaves2: 'leaves:#3f8a5a', liquid: 'void'}, sky: ['#0a0614', '#2a1a3a'], fog: '#1a1028', light: 0.75, lightColor: '#d8c0ff', stars: true, weather: 'end', far: 'pillars', trees: ['chorus'], decor: {chorus: 6, endRock: 1}},
  {id: 'end_midlands', name: 'Endská střední pásma', region: 'end', P: {ground: 'spots:#e8e4b0:#d0cc98', road: 'bands:#b88ab8:#a070a0', rock: 'spots:#e0dca8:#c8c490', rock2: 'plain:#2a1a3a', wood: 'bark:#7a5a8a', leaves: 'leaves:#9a6aa8', leaves2: 'leaves:#3f8a5a', liquid: 'void'}, sky: ['#0a0614', '#2a1a3a'], fog: '#1a1028', light: 0.75, lightColor: '#d8c0ff', stars: true, weather: 'end', far: 'pillars', trees: ['chorus'], decor: {chorus: 2, endRock: 3}},
  {id: 'small_end_islands', name: 'Malé endské ostrovy', region: 'end', P: {ground: 'spots:#e8e4b0:#d0cc98', road: 'bands:#b88ab8:#a070a0', rock: 'spots:#e0dca8:#c8c490', rock2: 'plain:#2a1a3a', wood: 'bark:#7a5a8a', leaves: 'leaves:#9a6aa8', leaves2: 'leaves:#3f8a5a', liquid: 'void'}, sky: ['#0a0614', '#2a1a3a'], fog: '#1a1028', light: 0.75, lightColor: '#d8c0ff', stars: true, mode: 'void', weather: 'end', far: 'pillars', trees: ['chorus'], decor: {}, water: {floatIsland: 5}},
  {id: 'end_barrens', name: 'Endské pustiny', region: 'end', P: {ground: 'spots:#e8e4b0:#d0cc98', road: 'bands:#b88ab8:#a070a0', rock: 'spots:#e0dca8:#c8c490', rock2: 'plain:#2a1a3a', wood: 'bark:#7a5a8a', leaves: 'leaves:#9a6aa8', leaves2: 'leaves:#3f8a5a', liquid: 'void'}, sky: ['#0a0614', '#2a1a3a'], fog: '#1a1028', light: 0.75, lightColor: '#d8c0ff', stars: true, weather: 'end', far: 'pillars', trees: ['chorus'], decor: {endRock: 2}},
];

// ---------------------------------------------------------------------
// Čím je který biom zvláštní
//  use  – části trati, které se v něm určitě objeví
//  foes – kdo v něm bydlí
//  gear – skis (lyže) / skates (brusle), wind – vítr, chase – honička
// ---------------------------------------------------------------------
const REGION_PLAY = {
  louky: { use: ['foe', 'wall', 'gap'], foes: ['beetle', 'hog'] },
  snih: { use: ['spikes', 'steps', 'gap'], foes: ['snowbug', 'hog'] },
  voda: { use: ['stones', 'movers', 'bridge'], foes: ['crab'] },
  teplo: { use: ['bomb', 'steps', 'foe'], foes: ['scorpion', 'hog'] },
  hory: { use: ['steps', 'stones', 'spikes'], foes: ['rockbug', 'hog'] },
  jeskyne: { use: ['spikes', 'bridge', 'stones'], foes: ['bat', 'rockbug'] },
  nether: { use: ['spikes', 'stones', 'bridge'], foes: ['fireling', 'redbug'] },
  end: { use: ['stones', 'movers', 'gap'], foes: ['endbug', 'bat'] },
};
const PLAY = {
  plains: { use: ['foe', 'gap', 'row'] },
  sunflower_plains: { use: ['row', 'spring', 'foe'] },
  meadow: { use: ['ditch', 'row', 'gap'] },
  forest: { use: ['wall', 'plant', 'foe'] },
  flower_forest: { use: ['plant', 'spring', 'row'], foes: ['beetle', 'greenbug'] },
  birch_forest: { use: ['weave', 'wall', 'foe'] },
  old_growth_birch_forest: { use: ['steps', 'weave', 'gap'] },
  cherry_grove: { use: ['spring', 'bridge', 'stones'], foes: ['pinkbug'] },
  dark_forest: { use: ['shroom', 'plant', 'foe'], foes: ['bat', 'beetle'] },
  pale_garden: { use: ['weave', 'plant', 'ditch'], foes: ['palebug', 'bat'] },
  taiga: { use: ['wall', 'steps', 'foe'], foes: ['greenbug', 'hog'] },
  old_growth_spruce_taiga: { use: ['weave', 'steps', 'shroom'], foes: ['greenbug', 'hog'] },
  old_growth_pine_taiga: { use: ['stones', 'weave', 'foe'], foes: ['rockbug', 'hog'] },
  snowy_taiga: { use: ['slalom', 'spikes', 'gap'], gear: 'skis' },
  snowy_plains: { use: ['row', 'ditch', 'foe'] },
  ice_spikes: { use: ['spikes', 'weave', 'spikes'], gear: 'skates' },
  grove: { use: ['wall', 'spikes', 'steps'] },
  snowy_slopes: { use: ['slalom', 'gap', 'slalom'], gear: 'skis', down: true },
  river: { use: ['stones', 'movers', 'bridge'], foes: ['slime', 'beetle'] },
  frozen_river: { use: ['slalom', 'weave', 'gap'], foes: ['snowbug'], gear: 'skates' },
  beach: { use: ['bomb', 'movers', 'foe'] },
  snowy_beach: { use: ['spikes', 'movers', 'foe'], foes: ['snowbug', 'crab'] },
  stony_shore: { use: ['stones', 'weave', 'steps'] },
  warm_ocean: { use: ['bridge', 'spring', 'movers'] },
  lukewarm_ocean: { use: ['stones', 'bridge', 'row'] },
  deep_lukewarm_ocean: { use: ['movers', 'ferry', 'stones'] },
  ocean: { use: ['ferry', 'bridge', 'wall'] },
  deep_ocean: { use: ['zigzag', 'movers', 'ferry'] },
  cold_ocean: { use: ['bridge', 'bomb', 'stones'] },
  deep_cold_ocean: { use: ['zigzag', 'ferry', 'bomb'] },
  frozen_ocean: { use: ['stones', 'spikes', 'movers'], foes: ['snowbug', 'crab'] },
  deep_frozen_ocean: { use: ['ferry', 'spikes', 'zigzag'], foes: ['snowbug', 'crab'] },
  mushroom_fields: { use: ['shroom', 'spring', 'shroom'], foes: ['redbug', 'slime'] },
  savanna: { use: ['foe', 'gap', 'row'] },
  savanna_plateau: { use: ['steps', 'gap', 'steps'] },
  windswept_savanna: { use: ['stones', 'steps', 'bomb'], wind: true },
  desert: { use: ['bomb', 'ditch', 'foe'] },
  badlands: { use: ['steps', 'bomb', 'stones'] },
  eroded_badlands: { chase: 'boulder' },
  wooded_badlands: { use: ['bomb', 'wall', 'plant'] },
  jungle: { use: ['plant', 'stones', 'spring'], foes: ['greenbug', 'slime'] },
  sparse_jungle: { use: ['plant', 'bridge', 'wall'], foes: ['greenbug', 'hog'] },
  bamboo_jungle: { use: ['weave', 'zigzag', 'plant'], foes: ['greenbug', 'hog'] },
  swamp: { use: ['stones', 'shroom', 'foe'], foes: ['slime'] },
  mangrove_swamp: { use: ['bridge', 'zigzag', 'foe'], foes: ['slime'] },
  windswept_hills: { use: ['steps', 'gap', 'foe'], wind: true },
  windswept_gravelly_hills: { use: ['weave', 'bomb', 'steps'], wind: true },
  windswept_forest: { use: ['wall', 'stones', 'plant'], wind: true },
  stony_peaks: { use: ['steps', 'stones', 'zigzag'] },
  jagged_peaks: { chase: 'snowball' },
  frozen_peaks: { use: ['slalom', 'spikes', 'gap'], foes: ['snowbug'], gear: 'skates' },
  dripstone_caves: { use: ['spikes', 'steps', 'stones'] },
  lush_caves: { use: ['spring', 'plant', 'bridge'], foes: ['slime', 'bat'] },
  deep_dark: { use: ['bridge', 'zigzag', 'spikes'], foes: ['bat', 'tealbug'] },
  nether_wastes: { use: ['spikes', 'bomb', 'stones'] },
  soul_sand_valley: { use: ['bridge', 'spikes', 'ditch'], foes: ['fireling', 'palebug'] },
  crimson_forest: { use: ['shroom', 'plant', 'spikes'] },
  warped_forest: { use: ['shroom', 'movers', 'zigzag'], foes: ['tealbug', 'fireling'] },
  basalt_deltas: { chase: 'fireball' },
  the_end: { use: ['stones', 'gap', 'foe'] },
  end_highlands: { use: ['steps', 'movers', 'spring'] },
  end_midlands: { use: ['bridge', 'bomb', 'ferry'] },
  small_end_islands: { use: ['stones', 'movers', 'stones'] },
  end_barrens: { use: ['zigzag', 'ferry', 'bomb'] },
};

// ---------------------------------------------------------------------
// Barvy a prostředí biomu -> THEMES
// ---------------------------------------------------------------------
function surfOf(str) {
  const [k, a, c] = str.split(':');
  const kind = { stone: 'rock', cobble: 'rock', bark: 'dirt', mud: 'dirt', cactus: 'plain', leaves: 'leaves', glow: 'leaves' }[k] || k;
  if (k === 'lava') return ['#ff7a2a', 'lava'];
  if (k === 'mossy') return ['#8f9a88', 'rock'];
  return [a, (kind === 'bands' || kind === 'spots') ? kind + ':' + c : kind];
}
function biomTheme(w) {
  const play = PLAY[w.id], cold = /snow|ice/.test(w.P.ground), voidy = w.P.liquid === 'void', lava = w.P.liquid === 'lava';
  const deep = w.id === 'dripstone_caves' || w.id === 'deep_dark';
  const th = {
    biom: w, sky: w.sky, fog: w.fog, stars: w.stars, mode: w.mode || 'land', cold,
    top: surfOf(w.P.road), side: surfOf(w.mode === 'water' ? w.P.wood : w.P.rock2), hill: surfOf(w.P.ground),
    pit: voidy ? ['#1c1030', 'plain'] : (deep ? [shade(surfOf(w.P.rock2)[0], -.55), 'rock'] : surfOf(w.P.liquid)),
    pitY: voidy ? -12 : (deep ? -7 : -2.3), deathY: voidy || deep ? -5.5 : -3.2,
    pitWord: lava ? 'Pálí to!' : (voidy || deep ? 'Jejda!' : 'Žbluňk!'),
    light: w.lightColor || '#ffffff', bright: .95 * Math.max(.78, w.light || 1),
    fogNear: w.ceiling ? 18 : 22, fogFar: w.ceiling ? 56 : 70,
    gear: play.gear, wind: !!play.wind, grav: w.region === 'end' ? .74 : 1, weather: w.weather, ceiling: w.ceiling,
    spike: lava ? 'fire' : (cold ? 'ice' : 'rock'),
  };
  if (play.gear === 'skates') th.top = ['#bfe6fa', 'ice'];
  return th;
}

// ---------------------------------------------------------------------
// ČÁSTI TRATI
// Vzdálenosti jsou schválně mírné: skok doletí 4,5 m, mezery mají nejvýš 2,8 m.
// c.d = obtížnost 0–1, c.r() = náhoda daná biomem (trať je pokaždé stejná).
// ---------------------------------------------------------------------
const SECT = {
  row(b, c) { b.ground(12).crate('wood', -2, 5).crate('wood', 0, 5).crate('wood', 2, 5).stars(c.side() * 1.6, 8, 3); },
  wall(b, c) { const s = c.side(); b.ground(13).stack(['wood', 'wood'], 0, 5).crate('wood', s * 2, 5).stars(-s * 2, 4, 3).stack(c.d > .4 ? ['wood', 'wood', 'wood'] : ['wood', 'wood'], s * 2, 10); },
  foe(b, c) {
    const two = c.d > .3; b.ground(two ? 17 : 13); c.hintFoe(b, c.foe());
    b.enemy(c.foe(), 0, 6.5, 1.5).stars(c.side() * 2, 2, 3);
    if (two) b.enemy(c.foe(true), 0, 12.5, 1.7 ).crate('wood', c.side() * 2.2, 14.5);
  },
  plant(b, c) { const s = c.side(); b.ground(13).enemy('plant', s * 1.6, 7, 0).crate('wood', -s * 1.8, 7).stars(-s * 1.8, 9, 3); if (c.d > .5) b.enemy('plant', -s * 1.6, 11, 0); },
  gap(b, c) { const g = 1.8 + c.d * 1; b.ground(4); b.gap(g); c.hint(b, -1.5, 'gap'); b.arc(0, -.5, g + .5, b.y, 1.3, 4); b.ground(7).stars(0, 2, 3); },
  stones(b, c) {
    const n = 2 + (c.d > .3 ? 1 : 0) + (c.d > .75 ? 1 : 0), sz = 2.8 - c.d * .4, cl = 1.1 + c.d * .5, off = .25 + c.d * .8;
    b.ground(4); b.gap(n * sz + (n + 1) * cl); c.hint(b, -1, 'stones'); let s = c.side();
    for (let i = 0; i < n; i++) { const dz = cl + sz / 2 + i * (sz + cl); b.plat(s * off, b.y, dz, sz, sz).stars(s * off, dz, 1); s = -s; }
    b.ground(6);
  },
  movers(b, c) {
    const n = c.d > .6 ? 3 : 2, cl = 1, sz = 3, amp = 1 + c.d * .3, sp = .5 + c.d * .15;
    b.ground(4); b.gap(n * sz + (n + 1) * cl); c.hint(b, -1, 'mover');
    for (let i = 0; i < n; i++) { const dz = cl + sz / 2 + i * (sz + cl); b.mover(0, b.y, dz, 'x', amp, sp, i * Math.PI * .5, sz, sz).stars(0, dz, 1, 1, b.y + 1.4); }
    b.ground(6);
  },
  ferry(b, c) { b.ground(4); b.gap(6.8); c.hint(b, -1, 'mover'); b.mover(0, b.y, 3.4, 'z', 1.6, .55, 0, 3.2, 3).stars(0, 2.6, 2, 1.6, b.y + 1.3); b.ground(6); },
  bridge(b, c) { const w = 3 - c.d * .5; b.ground(3); b.ground(9, { w }); c.hint(b, -1.5, 'bridge'); b.stars(0, 1.5, 5, 1.5); b.ground(5).crate('wood', c.side() * 2, 3); },
  zigzag(b, c) { const s = c.side(); b.ground(3); b.ground(5, { x: s * 1.1, w: 3.4 }).stars(s * 1.1, 1, 3); b.ground(5, { x: -s * 1.1, w: 3.4 }).stars(-s * 1.1, 1, 3); if (c.d > .5) b.ground(5, { x: s * 1.1, w: 3.4 }).crate('wood', s * 1.6, 2.5); b.ground(5); },
  steps(b, c) {
    const y = b.y, h = .9; b.ground(6, { y: y + h }).stars(0, 2, 2); b.ground(9, { y: y + h * 2 }).crate('wood', -2, 4).crate('wood', 2, 4).stars(0, 4, 3);
    if (c.d > .4) b.enemy(c.foe(), 0, 6.5, 1.5);
    b.ground(5, { y: y + h }).stars(0, 1, 2); b.ground(4, { y });
  },
  ditch(b, c) { const y = b.y; b.ground(6, { y: y - .9 }); c.hint(b, .5, 'ditch'); b.stars(0, 1, 3).crate('wood', c.side() * 2, 3); b.ground(5, { y }); },
  spring(b, c) { b.ground(12); c.hint(b, 1, 'spring'); b.crate('spring', 0, 5).column(0, 5, b.y + 2, 5).crate('wood', c.side() * 2, 9); },
  shroom(b, c) { b.ground(13); c.hint(b, 1, 'shroom'); b.shroom(0, 4.5).column(0, 4.5, b.y + 2.2, 3).shroom(c.side() * 1.6, 9).crate('wood', 0, 11.5); },
  spikes(b, c) { b.ground(c.d > .35 ? 16 : 12); c.hint(b, 1.5, c.th.spike === 'fire' ? 'fire' : (c.th.spike === 'ice' ? 'spikes' : 'stalag')); for (const x of [-1.5, 0, 1.5]) b.spike(x, 6, 0); if (c.d > .35) for (const x of [-1.5, 0, 1.5]) b.spike(x, 11, 2.4); b.stars(0, 8, 2); },
  bomb(b, c) { const s = c.side(); b.ground(13); c.hint(b, 1, 'bomb'); b.crate('wood', s * 1.1, 6).crate('bomb', 0, 6).crate('wood', -s * 1.1, 6).stars(-s * 2.2, 5, 3); if (c.d > .5) b.stack(['wood', 'bomb'], s * 2.1, 10.5); },
  weave(b, c) { let s = c.side(); const n = c.d > .5 ? 4 : 3; b.ground(4 + n * 4); c.hint(b, 1, 'weave'); for (let i = 0; i < n; i++) { b.crate('metal', s * 1.5, 4 + i * 4).crate('metal', s * .5, 4 + i * 4).stars(-s * 1.4, 4 + i * 4, 1); s = -s; } },
  slalom(b, c) { let s = c.side(); b.ground(17); c.hint(b, .5, 'slalom'); for (let i = 0; i < 4; i++) { b.gate(3 + i * 4, s * 1.2).stars(s * 1.2, 3 + i * 4, 1); s = -s; } },
  rest(b, c) { b.ground(12); c.hint(b, 0, 'check'); b.crate('check', 0, 3); const k = c.n++; if (k % 2 === 0) b.crate(k % 4 ? 'life' : 'shield', c.side() * 2, 7); b.stars(0, 6, 4); },
};
const EASY = ['row', 'wall', 'foe', 'gap', 'ditch', 'spring'];

function biomLevel(w, idx) {
  const play = Object.assign({}, REGION_PLAY[w.region], PLAY[w.id]), d = idx / (BIOMES.length - 1), theme = 'b_' + w.id;
  return { id: w.id, name: w.name, region: w.region, theme, chase: play.chase, build: b => play.chase ? buildChase(b, w, d, play) : buildRun(b, w, d, play) };
}
function sectCtx(w, d, play, salt) {
  let s = 7919 * (salt + 3) + w.id.length * 104729; for (const ch of w.id) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const r = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const seen = {};
  return {
    d, r, n: 0, th: THEMES['b_' + w.id], side: () => r() < .5 ? -1 : 1,
    foe: other => play.foes[other && play.foes.length > 1 ? 1 : 0],
    hint(b, dz, key) { if (seen[key]) return; seen[key] = 1; b.hint(dz, key); },
    hintFoe(b, f) { this.hint(b, 1, f === 'hog' ? 'hog' : 'beetle'); },
  };
}
function buildRun(b, w, d, play) {
  const c = sectCtx(w, d, play, 1), y0 = 0;
  // klidný rozjezd
  b.ground(16, { y: y0 }).stars(0, 3, 4).crate('wood', -2, 10).crate('wood', 2, 10).stars(0, 12, 2);
  c.hint(b, 1, play.gear || (play.wind ? 'wind' : (w.region === 'end' ? 'moon' : 'calm')));
  // zvláštnosti biomu + klidnější části mezi nimi, po každých dvou kontrolní bod
  const total = 6 + Math.round(d * 3), list = play.use.slice(), noNarrow = play.gear, pool = EASY.concat(REGION_PLAY[w.region].use, d > .25 ? ['stones', 'steps', 'plant'] : [])
    .filter(k => !(noNarrow && (k === 'bridge' || k === 'zigzag')));
  while (list.length < total) {
    const k = pool[Math.floor(c.r() * pool.length)], at = Math.floor(c.r() * (list.length + 1));
    if (list[at] === k || list[at - 1] === k) continue;
    if (list.filter(x => x === k).length >= 2) continue;
    list.splice(at, 0, k);
  }
  list.forEach((k, i) => {
    SECT[k](b, c);
    if (i % 2 === 1 && i < list.length - 1) SECT.rest(b, c);
    if (play.down) b.y -= .3;
  });
  b.ground(16).crate('wood', -2, 4).crate('wood', 0, 4).crate('wood', 2, 4).stars(0, 7, 3).goal(12);
}
// honička: běží se směrem ke kameře, proto jen široké pruhy a krátké skoky
function buildChase(b, w, d, play) {
  const c = sectCtx(w, d, play, 5); b.chase = play.chase;
  b.ground(22).hint(1, 'run_' + play.chase).stars(0, 3, 5).crate('wood', -2.2, 11).crate('wood', 2.2, 11).stars(0, 15, 4);
  for (let i = 0; i < 5; i++) {
    const s = c.side(), g = 1.9 + d * .5;
    if (i % 2 === 0) { b.gap(g).arc(0, -.5, g + .5, b.y, 1.3, 4); b.ground(15); }
    else b.ground(15, { y: b.y + (i === 1 ? .8 : -.8) });
    if (i === 1 || i === 3) b.crate('check', 0, 2.5);
    b.crate('metal', s * 1.6, 7).crate('wood', -s * 1.8, 7).stars(-s * 1.8, 8.5, 3).crate('wood', s * 1.8, 12.5);
  }
  b.ground(18).crate('life', c.side() * 2, 6).stars(0, 8, 4).goal(15);
}

BIOMES.forEach(w => { THEMES['b_' + w.id] = biomTheme(w); });
BIOMES.forEach((w, i) => LEVELS.push(biomLevel(w, i)));

// ---------------------------------------------------------------------
// DEKORACE BIOMŮ
// ---------------------------------------------------------------------
function decorateBiom(w, th, b, zStart, zEnd) {
  const m = s => matSurf(...surfOf(s)), P = w.P, col = c => matCol(c);
  const wood = m(P.wood), leaf = m(P.leaves), leaf2 = m(P.leaves2), rockM = m(P.rock), rock2 = m(P.rock2), snowM = matCol('#f7fbff', 'snow');
  const cone = (g, r, h, mt, x, y, z) => { const o = new THREE.Mesh(CONE, mt); o.scale.set(r, h, r); o.position.set(x || 0, (y || 0) + h / 2, z || 0); g.add(o); return o; };
  const glow = (g, tex, s, y) => { const o = new THREE.Sprite(GLOWM[tex] || (GLOWM[tex] = new THREE.SpriteMaterial({ map: TEX[tex], transparent: true, depthWrite: false, opacity: .8 }))); o.scale.set(s, s, 1); o.position.y = y; g.add(o); };
  const GREEN = matCol('#6fb84d', 'plain'), WHITE = col('#ffffff');
  const spruce = (k, top) => g => { g.scale.setScalar(k); cyl(g, .22, 1.2, wood, 0, .6, 0); for (let i = 0; i < 3; i++) cone(g, 1.4 - i * .35, 1.5, i === 2 && top ? snowM : leaf, 0, .9 + i * .9); };
  const bigMush = c => g => { cyl(g, .32, 2.6, matCol('#efe6d6'), 0, 1.3, 0); ball(g, 1.6, col(c), 0, 2.6, 0, .55); if (c === '#e2493f') for (let i = 0; i < 5; i++) ball(g, .2, WHITE, Math.cos(i * 1.26) * 1, 3.2, Math.sin(i * 1.26) * 1, .6); };
  const round = (h, r, sp) => g => { cyl(g, .24, h, wood, 0, h / 2, 0); ball(g, r, leaf, 0, h + r * .5, 0, .85); ball(g, r * .7, leaf2, sp || .7, h + r * .9, .3, .85); ball(g, r * .65, leaf, -.6, h + r, -.3, .85); };
  const birch = h => g => { cyl(g, .2, h, matCol('#f4f1ea'), 0, h / 2, 0); for (let i = 0; i < 4; i++) box(g, .42, .1, .2, col('#3b3b44'), 0, .5 + i * h / 5, .1, 1, .03); ball(g, 1.1, leaf, 0, h + .5, 0, 1.15); ball(g, .7, leaf2, .5, h + 1.3, .2); };
  const nether = g => { cyl(g, .3, 3, wood, 0, 1.5, 0); ball(g, 1.5, leaf, 0, 3.2, 0, .6); for (const s of [-1, 1]) { ball(g, .3, leaf2, s * .9, 3.1, .5); ball(g, .5, leaf, s * 1.1, 2.5, 0, 1.3); } };
  const T = {
    oak: round(2.3, 1.3), birch: birch(2.8), tallBirch: birch(4.4), cherry: g => { round(2, 1.4, 1)(g); ball(g, 1, leaf2, -1.2, 2.5, .4, .7); },
    darkOak: g => { cyl(g, .42, 2.2, wood, 0, 1.1, 0); ball(g, 1.9, leaf, 0, 2.9, 0, .6); ball(g, 1.2, leaf2, .8, 3.4, .5, .6); }, pale: g => { round(2.5, 1.3)(g); for (let i = 0; i < 4; i++) box(g, .08, 1, .08, leaf2, Math.cos(i * 1.6) * 1.1, 2.1, Math.sin(i * 1.6) * 1.1, 1, .03); },
    spruce: spruce(1.05), pine: g => { cyl(g, .22, 4, wood, 0, 2, 0); cone(g, 1.3, 1.6, leaf, 0, 3); cone(g, .9, 1.4, leaf, 0, 4); }, snowSpruce: spruce(1.05, true),
    bigMushRed: bigMush('#e2493f'), bigMushBrown: bigMush('#a8794e'),
    acacia: g => { const t = cyl(g, .2, 2.6, wood, .25, 1.2, 0); t.rotation.z = -.25; ball(g, 1.7, leaf, .6, 2.7, 0, .3); ball(g, 1, leaf2, -.6, 2.2, .3, .3); },
    cactus: g => { const c = matCol('#5f9e4f'); cyl(g, .32, 2, c, 0, 1, 0); ball(g, .32, c, 0, 2, 0); for (const s of [-1, 1]) { box(g, .5, .28, .28, c, s * .45, .9 + s * .2, 0, 1, .1); cyl(g, .16, .8, c, s * .7, 1.25 + s * .2, 0); } },
    jungle: g => { cyl(g, .3, 4.4, wood, 0, 2.2, 0); ball(g, 1.8, leaf, 0, 4.6, 0, .55); ball(g, 1.1, leaf2, .9, 3.6, .3, .5); for (let i = 0; i < 3; i++) box(g, .07, 1.6, .07, leaf2, Math.cos(i * 2.1) * 1.2, 3.5, Math.sin(i * 2.1) * 1.2, 1, .03); },
    bamboo: g => { for (let i = 0; i < 4; i++) { const h = rand(3, 5), x = rand(-.5, .5), z = rand(-.5, .5); cyl(g, .09, h, matCol('#7ab648'), x, h / 2, z); box(g, .6, .05, .16, leaf, x + .2, h * .8, z, 1, .02); box(g, .16, .05, .6, leaf, x, h * .65, z + .2, 1, .02); } },
    swampOak: g => { cyl(g, .32, 2, wood, 0, 1, 0); ball(g, 1.6, leaf, 0, 2.5, 0, .55); for (let i = 0; i < 5; i++) box(g, .07, 1.2, .07, leaf2, Math.cos(i * 1.26) * 1.3, 1.9, Math.sin(i * 1.26) * 1.3, 1, .03); },
    mangrove: g => { cyl(g, .22, 2, wood, 0, 1.9, 0); for (let i = 0; i < 4; i++) { const l = cyl(g, .09, 1.5, wood, Math.cos(i * 1.57) * .4, .6, Math.sin(i * 1.57) * .4); l.rotation.set(Math.sin(i * 1.57) * -.5, 0, Math.cos(i * 1.57) * .5); } ball(g, 1.4, leaf, 0, 3.3, 0, .7); ball(g, .8, leaf2, .9, 2.9, 0, .7); },
    azalea: g => { cyl(g, .18, 1.4, wood, 0, .7, 0); ball(g, 1.1, leaf, 0, 1.9, 0, .7); for (let i = 0; i < 5; i++) ball(g, .16, col('#e86ab0'), Math.cos(i * 1.26) * .9, 2.1, Math.sin(i * 1.26) * .9); },
    crimson: nether, warped: nether,
    chorus: g => { const c = matCol('#9a6aa8'), f = matCol('#e6d8f0'); cyl(g, .18, 2, c, 0, 1, 0); for (const s of [-1, 1]) { box(g, .8, .22, .22, c, s * .4, 1 + s * .3, 0, 1, .08); cyl(g, .15, 1.1, c, s * .8, 1.5 + s * .3, 0); ball(g, .26, f, s * .8, 2.1 + s * .3, 0); } ball(g, .3, f, 0, 2.1, 0); },
  };
  const tree = g => { const [n, k] = pick(w.trees).split(':'); T[n](g); g.scale.multiplyScalar((+k || 1) * rand(.85, 1.15)); };
  const boulder = (s0, s1, mt) => g => { const s = rand(s0, s1); ball(g, s, mt, 0, s * .4, 0, .75, 1.1); ball(g, s * .55, mt, s * .8, s * .2, .2, .75); };
  const spike = (mt, h0, h1, r) => g => { const h = rand(h0, h1); cone(g, r, h, mt); cone(g, r * .6, h * .55, mt, r, 0, .2); };
  const fire = (c1, tex) => g => { cone(g, .35, 1, emis(c1)); cone(g, .22, .7, emis('#ffe08a'), .15, 0, .15); glow(g, tex, 2.6, .6); };
  const D = {
    tree, bush: g => { ball(g, .75, leaf, 0, .35, 0, .7); ball(g, .5, leaf2, .55, .3, .2, .7); },
    tallGrass: g => { for (let i = 0; i < 4; i++) cone(g, .07, rand(.5, .9), GREEN, rand(-.3, .3), 0, rand(-.3, .3)).rotation.z = rand(-.25, .25); },
    flower: g => { for (let i = 0; i < 3; i++) { const x = rand(-.5, .5), z = rand(-.5, .5), h = rand(.35, .6); cyl(g, .03, h, GREEN, x, h / 2, z); ball(g, .15, col(pick(['#e2493f', '#f5d547', '#f6b3ab', '#ffffff', '#9a62d0'])), x, h, z, .7); } },
    sunflower: g => { cyl(g, .05, 1.9, GREEN, 0, .95, 0); for (const s of [-1, 1]) { const c = cyl(g, .42, .1, col('#f5d547'), 0, 1.95, s * .02); c.rotation.x = Math.PI / 2; } const c = cyl(g, .2, .2, col('#6a4428'), 0, 1.95, 0); c.rotation.x = Math.PI / 2; },
    mushroom: g => { cyl(g, .12, .5, matCol('#fff6e6'), 0, .25, 0); ball(g, .4, col(pick(['#e2493f', '#a8794e'])), 0, .52, 0, .55); },
    moss: g => { ball(g, .8, leaf2, 0, .05, 0, .3); ball(g, .5, leaf, .6, .05, .2, .35); }, rock: boulder(.35, .7, rockM), boulder: boulder(.9, 1.6, rockM),
    snowRock: g => { boulder(.5, 1, matCol('#a8b0b8', 'rock'))(g); ball(g, .55, snowM, 0, .65, 0, .4); }, iceSpike: spike(matCol('#a8d4f2', 'ice'), 2, 5.5, .6),
    dune: g => { ball(g, 1.8, m(P.ground), 0, -.2, 0, .35); }, deadBush: g => { for (let i = 0; i < 5; i++) { const t = box(g, .06, .8, .06, col('#8a5a33'), 0, .35, 0, 1, .02); t.rotation.set(Math.cos(i * 1.26) * .6, 0, Math.sin(i * 1.26) * .6); } },
    cactus: T.cactus, pillar: g => { const h = rand(2.5, 6), r = rand(.6, 1.1); cyl(g, r, h, rockM, 0, h / 2, 0); cyl(g, r * 1.25, .5, rock2, 0, h, 0); }, bamboo: T.bamboo,
    stalagmite: spike(rockM, 1.2, 3, .5), glowBerry: g => { cyl(g, .05, 1.6, GREEN, 0, .8, 0); ball(g, .2, emis('#f2a030'), .1, 1.6, 0); glow(g, 'glowGold', 2, 1.6); },
    sculk: g => { ball(g, .7, matCol('#16323a', 'spots:#2a9a9a'), 0, .05, 0, .4); for (const s of [-1, 1]) cone(g, .1, .7, emis('#2ac8c0'), s * .3, .1); glow(g, 'glowBlue', 1.8, .5); },
    glowstone: g => { ball(g, .5, emis('#f2c860'), 0, .4, 0); glow(g, 'glowGold', 3.2, .5); }, lavaPool: g => { cyl(g, 1.2, .08, emis('#ff7a2a'), 0, .03, 0); glow(g, 'glowFire', 3, .3); },
    fire: fire('#ff7a2a', 'glowFire'), soulFire: fire('#3ac8e0', 'glowBlue'),
    fossil: g => { const c = matCol('#efe9dc'); for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(RIB, c); t.position.set(0, 0, i * .7 - 1); g.add(t); } },
    basalt: g => { for (let i = 0; i < 4; i++) { const h = rand(.8, 3.4); cyl(g, .38, h, rockM, (i % 2) * .7, h / 2, Math.floor(i / 2) * .7); } },
    fungus: g => { cyl(g, .12, .7, wood, 0, .35, 0); ball(g, .4, leaf, 0, .75, 0, .6); ball(g, .1, leaf2, .2, .95, .1); }, chorus: T.chorus, endRock: boulder(.6, 1.4, rockM),
    // do vody a do prázdna
    lilyPad: g => { cyl(g, .55, .06, matCol('#4fa646'), 0, .05, 0); if (Math.random() < .5) ball(g, .16, col('#f6b3ab'), 0, .15, 0); },
    iceberg: g => { const s = rand(1, 2.2); cone(g, s, s * 1.8, matCol('#d6eefc', 'snow'), 0, -.3); cone(g, s * .7, s, matCol('#a8d4f2', 'ice'), s * .8, -.2, .3); },
    island: g => { ball(g, 2.4, matCol('#efd79a', 'sand'), 0, -.1, 0, .35); if (Math.random() < .7) { cyl(g, .16, 2, matCol('#b88a52', 'dirt'), 0, 1.5, 0); for (let i = 0; i < 5; i++) { const l = grp(g, 0, 2.5, 0); l.rotation.y = i * 1.26; const f = ball(l, 1, matCol('#4fa646', 'leaves'), 0, -.1, .9); f.scale.set(.32, .07, 1); f.rotation.x = .35; } } },
    coral: g => { const c = col(pick(['#e86a8a', '#f2a242', '#9a62d0', '#f5d547'])); for (let i = 0; i < 4; i++) { const h = rand(.6, 1.5); const t = cyl(g, .13, h, c, rand(-.5, .5), h / 2 - .1, rand(-.5, .5)); t.rotation.z = rand(-.35, .35); ball(g, .2, c, t.position.x, h - .1, t.position.z); } },
    kelp: g => { for (let i = 0; i < 3; i++) { const t = box(g, .16, rand(.7, 1.5), .06, matCol('#3f8a4a'), rand(-.4, .4), .3, rand(-.4, .4), 1, .03); t.rotation.z = rand(-.3, .3); } },
    ruins: g => { const c = matCol('#5aa89a', 'rock'); for (const s of [-1, 1]) box(g, .7, rand(1.5, 3), .7, c, s * 1.3, .7, 0, 1, .06); box(g, 3.6, .5, .8, c, 0, 2, 0, 1, .06); },
    floatIsland: g => { const s = rand(1, 2.4); g.position.y += rand(-3, 3); ball(g, s, rockM, 0, 0, 0, .4); cone(g, s * .8, s * 1.4, rockM, 0, -s * 1.4).rotation.x = Math.PI; if (Math.random() < .5) { const t = grp(g, 0, s * .3, 0); T.chorus(t); } },
  };
  const pool = o => { const p = []; for (const k in (o || {})) for (let i = 0; i < Math.round(o[k] * 2); i++) p.push(D[k]); return p; };
  const land = pool(w.decor), wet = pool(w.water);
  const put = (p, x, y, z) => { if (!p.length) return; const g = grp(W.root, x, y, z); g.rotation.y = rand(0, 6.28); pick(p)(g); W.cull.push({ o: g, z }); };
  const segs = [{ z0: zStart, z1: 0, y: 0 }, ...b.segs, { z0: b.z, z1: zEnd, y: b.y }];
  for (const sg of segs) {
    const len = sg.z0 - sg.z1, n = Math.max(1, Math.round(len / 3));
    for (const s of [-1, 1]) {
      const hill = th.mode === 'land' || (th.mode === 'shore' && s < 0);
      for (let i = 0; i < n; i++) {
        const z = rand(sg.z1, sg.z0);
        if (hill) put(land, s * rand(4.6, 12), sg.y + 1.4, z);
        else if (i % 2 === 0) put(wet, s * rand(6, 17), th.mode === 'void' ? -2 : th.pitY, z);
      }
    }
  }
  // strop jeskyně s krápníky
  if (th.ceiling) {
    const cm = m(th.ceiling), len = zStart - zEnd;
    box(W.root, 40, 2, len, cm, 0, 13, (zStart + zEnd) / 2, 1.5, .04);
    for (let z = zStart; z > zEnd; z -= rand(2, 4)) { const g = grp(W.root, pick([-1, 1]) * rand(3.5, 13), 12.2, z), h = rand(1, 3.6); const o = cone(g, rand(.3, .7), h, cm, 0, -h); o.rotation.x = Math.PI; W.cull.push({ o: g, z }); }
  }
  // obzor
  if (w.far !== 'none') {
    const fc = matCol(mix(surfOf(w.P.ground)[0], w.fog, .45), 'plain');
    for (let z = zStart; z > zEnd - 30; z -= rand(10, 18)) for (const s of [-1, 1]) {
      const h = rand(8, 20), r = rand(7, 14), g = grp(W.root, s * rand(24, 40), -2, z);
      if (w.far === 'hills') ball(g, 1, fc).scale.set(r, h * .7, r);
      else if (w.far === 'mountains') { cone(g, r, h * 1.4, fc); if (th.cold || w.region === 'hory') cone(g, r * .36, h * .5, snowM, 0, h * .92); }
      else if (w.far === 'spikes') cone(g, r * .4, h * 1.7, fc);
      else cyl(g, r * (w.far === 'pillars' ? .3 : .8), h * 1.3, fc, 0, h * .5, 0);
    }
  }
}
function mix(a, b, t) { const x = hexToRgb(a), y = hexToRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
const CONE = new THREE.ConeGeometry(1, 1, 12), RIB = new THREE.TorusGeometry(1.1, .12, 6, 12, Math.PI), GLOWM = {}, EMIS = {};
function emis(c) { return EMIS[c] || (EMIS[c] = new THREE.MeshLambertMaterial({ color: c, emissive: new THREE.Color(c).multiplyScalar(.55) })); }

// ---------------------------------------------------------------------
// POČASÍ – lehké částice kolem hráče
// ---------------------------------------------------------------------
const WEATHER = {
  snow: { c: '#ffffff', n: 170, vy: -1.6, vx: .3, s: .16 }, petals: { c: '#f7a8cc', n: 90, vy: -.8, vx: .7, s: .2 }, spores: { c: '#a8f0c0', n: 80, vy: .25, vx: .15, s: .13 },
  ash: { c: '#ffb070', n: 110, vy: .7, vx: .3, s: .12 }, end: { c: '#d8a8ff', n: 90, vy: .3, vx: .1, s: .13 }, wind: { c: '#ffffff', n: 90, vy: -.1, vx: 9, s: .1 },
};
let weather = null;
function buildWeather(kind) {
  weather = null; const k = WEATHER[kind]; if (!k) return;
  const pos = new Float32Array(k.n * 3); for (let i = 0; i < k.n; i++) { pos[i * 3] = rand(-13, 13); pos[i * 3 + 1] = rand(-2, 10); pos[i * 3 + 2] = rand(-24, 8); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: k.c, size: k.s, map: TEX.dot, transparent: true, depthWrite: false })); pts.frustumCulled = false;
  W.root.add(pts); weather = { k, pos, g, t: 0 };
}
function updateWeather(dt) {
  if (!weather) return; const { k, pos, g } = weather; weather.t += dt;
  const vx = k === WEATHER.wind ? (Math.sin(G.time * .8) >= 0 ? k.vx : -k.vx) : k.vx, cx = P.pos.x, cy = P.pos.y, cz = P.pos.z, dir = G.chase ? -1 : 1;
  const z0 = dir > 0 ? cz - 24 : cz - 8, wrap = (v, lo, n) => lo + ((v - lo) % n + n) % n;
  for (let i = 0; i < pos.length; i += 3) {
    pos[i] = wrap(pos[i] + (vx + Math.sin(weather.t + i) * .4) * dt, cx - 13, 26); pos[i + 1] = wrap(pos[i + 1] + k.vy * dt, cy - 2, 12); pos[i + 2] = wrap(pos[i + 2], z0, 32);
  }
  g.attributes.position.needsUpdate = true;
}

boot();
