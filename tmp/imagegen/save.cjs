const fs=require('fs'),sharp=require('sharp');
const dir='C:/Users/aarif/.codex/generated_images/01a27d6e-7d2a-7623-9fa1-1785d98d4b86';
const files=JSON.parse(fs.readFileSync('tmp/imagegen/files.json'));
const mapping={0:'pepper',1:'coffee-beans',2:'cloves',3:'cinnamon-scales',4:'asafoetida',5:'black-cardamom',6:'cardamom',7:'kodampuli',8:'nutmeg',9:'coriander',10:'ginger-coffee',11:'cinnamon-rolls',12:'fennel-seeds',13:'cardamom-seeds',14:'nutmeg-mace'};
(async()=>{for(const [index,id] of Object.entries(mapping))await sharp(dir+'/'+files[index]).resize(800,600,{fit:'cover'}).webp({quality:84}).toFile('public/images/products/'+id+'.webp');})();
