import { defineConfig, UserConfig } from '@kubb/core'
import { pluginClient } from '@kubb/plugin-client'
import { pluginOas } from '@kubb/plugin-oas'
import { pluginReactQuery } from '@kubb/plugin-react-query'
import { pluginTs } from '@kubb/plugin-ts'

export const config:UserConfig = {
  root: '.',
  input: {
    path: 'http://localhost:3333/docs/json',
  },
  output: {
    path: './src/generated',
  },
  plugins: [
    pluginOas({ generators:[], validate:true }),
    pluginTs({
        output:{
          path:'./models'
        },
    }),
    pluginClient({
        baseURL:'http://localhost:3333',
        output: {
          path:'./api'
        },
        dataReturnType:'full'
    }),
    pluginReactQuery({
        output:{
          path:'./hooks'
        },
        paramsType:'inline',
        pathParamsType:'object',
        suspense:false,
        client: {
            baseURL:'http://localhost:3333',
            dataReturnType:'full',
        }
    }),
  ]
}

export default defineConfig(config)

