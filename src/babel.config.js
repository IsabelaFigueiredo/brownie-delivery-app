module.exports = function (api){
    api.cache(true);

    return{
        presents:[
            [
                "babel-presents-expo",
                {
                    jsxImportSource:"nativewind",
                },
            ],

            "nativewind/babel",
        ],
    };
};