const path = require('path')

const fs = require('fs')

const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const github = repository => `https://github.com/${(typeof repository === 'string' ? repository : repository.url).replace(/^.*github.com[:/]|^github:/, '').replace(/\.git$/, '')}`
const licenses = {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('Licenses', compilation => {
      compilation.hooks.processAssets.tap({ name: 'Licenses', stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT }, () => {
        const packages = new Set([__dirname, path.dirname(require.resolve('bulma/package.json'))])
        const collect = module => {
          if (module.modules) for (const child of module.modules) collect(child)
          if (module.resource?.includes(`${path.sep}node_modules${path.sep}`)) packages.add(module.resourceResolveData.descriptionFileRoot)
        }
        for (const chunk of compilation.chunks) {
          for (const module of compilation.chunkGraph.getChunkModulesIterable(chunk)) collect(module)
        }
        const entries = [...packages].map(dir => {
          const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'))
          const files = fs.readdirSync(dir)
          const license = files.find(file => /^(licen[sc]e|copying)(\.|$)/i.test(file))
          let text = fs.readFileSync(path.join(dir, license), 'utf8')
          if (!text.trim()) throw new Error(`Missing license: ${pkg.name}`)
          for (const file of files.filter(file => /^(notice|authors)(\.|$)/i.test(file))) text += `\n\n${fs.readFileSync(path.join(dir, file), 'utf8')}`
          return { name: dir === __dirname ? 'hugo-theme-0x148' : pkg.name, version: dir === __dirname ? fs.readFileSync(path.join(dir, 'VERSION'), 'utf8').trim() : pkg.version, identifier: pkg.license, github: github(pkg.repository), text }
        }).sort((a, b) => a.name.localeCompare(b.name))
        compilation.emitAsset('licenses.json', new compiler.webpack.sources.RawSource(JSON.stringify(entries, null, 2)))
      })
    })
  }
}

module.exports = (env, options) => {
  const isProd = options.mode === 'production'

  return {
    entry: {
      'main': ['./src/main.js', './src/main.scss'],
      'amp': ['./src/amp.scss']
    },
    output: {
      path: path.join(__dirname, 'assets'),
      filename: '[name].js'
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader'
          }
        },
        {
          test: /\.s[ac]ss$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                sourceMap: !isProd,
                importLoaders: 1
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                sourceMap: !isProd,
                postcssOptions: {
                  plugins: [
                    require('cssnano')({
                      options: {
                        discardComments: {
                          removeAll: !isProd
                        }
                      }
                    })
                  ]
                }
              }
            },
            {
              loader: 'sass-loader',
              options: {
                sourceMap: !isProd
              }
            }
          ]
        }
      ]
    },
    plugins: [
      licenses,
      new MiniCssExtractPlugin({
        filename: '[name].css'
      })
    ]
  }
}
