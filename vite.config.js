import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import Components from "unplugin-vue-components/vite";
import IconsResolver from "unplugin-icons/resolver";

export default defineConfig({
    plugins: [
        vue(),
        vueDevTools(),
        tailwindcss(),
        Icons(),
        Components({
            resolvers: [IconsResolver()],
            dts: false
        })
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
            $: fileURLToPath(new URL("./src/components", import.meta.url)),
            "#": fileURLToPath(new URL("./src/views", import.meta.url))
        }
    }
});
