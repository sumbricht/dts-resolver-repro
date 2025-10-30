https://github.com/sxzz/dts-resolver/issues

Resolver can't resolve declarations in @types/node




I'm trying to bundle type declarations that must include declarations from node_modules as part of the bundle (not as external references). While this works for most modules within node_modules, it fails for declarations that are grouped within a package such as @types/node.

In the function `createResolver`, the module resolution paths `["node_modules", "node_modules/@types"]` are hard-coded, but this fails to correctly resolve `'fs'` to `'node_modules/@types/node/fs.d.ts'`. Experimenting with this, I found that the following approach would work:

```
new ResolverFactory({
  ..
  modules: [
    "node_modules",
    ...tsConfig.typeRoots,
    ...tsConfig.typeRoots.flatMap(typeRoot => tsConfig.types.map(type => `${typeRoot}/${type}`))
  ]
})
```

While this would correctly 