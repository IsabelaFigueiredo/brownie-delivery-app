const{getDefautConfig}= require("expo/metro-config");
const {withNativewind}= require("nativewind/metro");

const config = getDefautConfig(__dirname);

module.exports= withNativewind(config, {
    input: ".src/global.css",

});