export default {
    module: {
      rules: [
        {
          test: '/.(csv|tsv)$/',
          use: ['csv-loader'],
        },
      ],
    },
  };