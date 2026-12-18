import {defineConfig} from 'vite'
import {fileURLToPath} from 'node:url'
export default defineConfig({resolve:{dedupe:['three'],alias:{'@':fileURLToPath(new URL('../src',import.meta.url))}},define:{'process.env.NODE_ENV':'"production"','process.env.NEXT_PUBLIC_BASE_PATH':'""'}})
