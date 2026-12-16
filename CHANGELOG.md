## [3.1.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/3.1.0...3.1.1) (2026-12-16)


### Bug Fixes

* bump OpenLayers version to 10.11.0 ([aa099ea](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/aa099ea2acb763b9c02a13dc227a83544b86e67e))

# [3.1.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/3.0.1...3.1.0) (2026-12-14)


### Bug Fixes

* **featureinfo:** keep FeatureInfo popups inside the viewport on small screens ([bff89be](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bff89bea17fd4bbec2a6e0bfc6f4e4411807e669))
* **layers:** read the optional refreshInterval with get() ([f67a706](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f67a7061b806b42a347ec35f6722d38904dd683d))
* **timeseries:** scroll the picker dialog inside its height cap ([fb3f18d](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/fb3f18df14cdf2312996e8b6b2d853a6549a7477))


### Features

* **layers:** configure time series layers ([9997a2b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/9997a2b524c8d5862f14d8801216ed84bba0b67e))
* **layers:** validate and document timeSeries.aggregate ([85d45a5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/85d45a5d416b8cc809ca2d730abdc06d0571551f))
* **layerswitcher:** show the time line below the active layer of a singleSelect group ([83ffc3b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/83ffc3b28e36582db0d6728a05503be30266e5e1))
* **timeseries:** styles and import for the month grid ([531f64c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/531f64cda8392d7640d9ed4e6766db0793f2123a))
* **timeseries:** translate the live and fixed time tooltips ([dab605e](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/dab605ebfe136f73dec6da0bad7327d33e010cb1))


### Performance Improvements

* **sta:** set refresh interval from 30s to 10m ([0deb2f8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/0deb2f8b7da30a3a9f80ba672cb608380f5491cc))

## [3.0.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/3.0.0...3.0.1) (2026-11-25)


### Bug Fixes

* **menus:** keep tools and ALKIS menus open while a tool is active ([be6288d](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/be6288d6363d28c1ef165c9992c12c37fdaa2754))

# [3.0.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.3.3...3.0.0) (2026-11-24)


### Bug Fixes

* **deps:** update dependency flask to v3.1.3 ([18a76df](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/18a76df97cb14349dd354f06a74dcf3f64057919))
* **deps:** update dependency psycopg2 to v2.9.13 ([664d9b8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/664d9b832e7506dbc9b5232a3954a1d0b44adf3f))
* **deps:** update dependency wtforms to v3.2.2 ([77b95c7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/77b95c7c5ef14110298cf4be5518379e47144cf0))
* remove deprecated docker proxy nexus.terrestris.de ([957e871](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/957e8718570a1840ce33b4fabd239eb691139209))
* set image name directly ([f146280](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f1462803fca665f3e798d54e38517997e3a0c688))
* store password_recovery.valid_till as timezone-aware timestamp ([32460a3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/32460a3f4801938c70b2e44c4481f90f05c0d164))
* **transport:** place timetable control inside left-controls-wrapper ([aeb2aa8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/aeb2aa807f353773116ecbb328421a5cd67a8615))
* use munimap-postgis as database service name ([a8cbd0c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a8cbd0c78cda339c68eabc185cf9d22ef1f7d0cc))


### chore

* **db:** consolidation of the databases into a single instance ([9186d74](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/9186d746dfd5e2c34c0319f2a10a0b0f6b7bcad1))
* **PostGIS:** upgrade database to version postgis:18-3.6 ([5d9733c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/5d9733cc4f7de9ccf213605ff0e03b196fbc1988))


### BREAKING CHANGES

* **db:** munimap-postres and munimap-postgis-mapbender have been
replaced by single database service
* **PostGIS:** Bump postgres to version 18 and Postgis to v3.6

## [2.3.3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.3.2...2.3.3) (2026-09-11)


### Bug Fixes

* update anol ([6ab305c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/6ab305c9588cf96e80af3e3c648966cf52fe85c9))

## [2.3.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.3.1...2.3.2) (2026-09-01)


### Bug Fixes

* **styles:** hide focus ring on mouse-clicked metadata links ([73fa71c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/73fa71ca79a854ae58220ffe33bfe169e76f27c2))

## [2.3.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.3.0...2.3.1) (2026-08-07)


### Bug Fixes

* use node 22 to be in sync with nvmrc ([683a5c3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/683a5c3eaaa4bdfa98e31544a7a4dcc66077fcc3))

# [2.3.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.2.0...2.3.0) (2026-07-17)


### Bug Fixes

* close tools menu via event broadcast instead of scope lookup ([ab0c5bd](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/ab0c5bd93052b3526ee0756c895f7a01cf2929d8))
* restore mutual exclusion and item wrapping in left-controls dropdowns ([5274c43](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/5274c43d31784f7b966b5dd7849eb15c57ddd520))
* revert "fix: documentation link" ([71d3561](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/71d3561d89f2786774bab4dce38e2ecd49f76082))
* **transport:** align map template with left_map_controls_column architecture ([c46e098](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/c46e09833de3f35790ea2d1ab25491ccd29b57ef))


### Features

* **transport:** add transport.yaml for public transport app ([97dee32](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/97dee3261b93044d47d7f640d1a2c00a7fb9bbc2))

# [2.2.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.1.0...2.2.0) (2026-06-10)


### Bug Fixes

* resolve sortablejs via anol's installed node_modules ([#425](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/425)) ([90be18f](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/90be18f860d354fd00bc4d29b579954ce0c9ed26))
* restore mutual exclusion and item wrapping in left-controls dropdowns ([85ff735](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/85ff7356c6465b47eaa472ef93a79c590bf9dcf1))
* **transport:** align map template with left_map_controls_column architecture ([02aa15a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/02aa15a1c75f5adad5bf88476e680a76b3c3280e))


### Features

* **transport:** add transport.yaml for public transport app ([1990b66](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/1990b66367bac17ec549f866d9e69c606c080476))

# [2.1.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/2.0.0...2.1.0) (2026-05-18)


### Bug Fixes

* remove layer-level sorting, keep group-level only ([66e3371](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/66e3371728de50d6334317eb5e510940a9008d9b))
* rename toggle to toggleToolsContainer and call via $scope directly ([5445566](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/5445566071590501098f605426c66448d4a8b8d1))
* replace jQuery UI Sortable with SortableJS for mobile compatibility ([518b07e](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/518b07e226e5da8fcc69f5c2f6a7f3532e244a2b))
* use $applyAsync in servicebutton/alkisbutton onDeactivate callbacks ([622118a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/622118ad7fb37c55b6b04dc84e9bbcef9f46fd77))


### Features

* replace absolute-positioned controls with CSS flex column ([afbc7c7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/afbc7c7971acbd16e38853b7c55d6f1a273e31a2))

# [2.0.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.12...2.0.0) (2026-05-07)


* Merge pull request [#413](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/413) from stadt-bielefeld/harmonisation ([d6e992e](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/d6e992ed14274f3bb19cda736e863c1c558d5913))


### Bug Fixes

* adds info page title to dev config as well ([0f1b465](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/0f1b46520521527ae1fda640ce4d094398787e53))
* default env for site_content_dir variable in test ([8a69ef8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/8a69ef8c58ec6cc51fa00cec2d30a029f54763b1))
* remove default title ([3dfdc28](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/3dfdc286c5a9e2bb802ed1387f31efc7aee2d191))
* remove unneeded fallbacks and 'safe' text filter ([f248bbc](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f248bbc63b29784fec43f2be8c0f9ab3e34f8e6c))
* simplify determination of info page title ([fdd8ae7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/fdd8ae76391518987c1a3cea8dbe5a31fa1d0d22))
* use webhook event  for documentation update ([6ee0be6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/6ee0be646750c72934a8663afef18078d2a15d33))


### Features

* allow configuring the maengelmelder ([#420](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/420)) ([d157cab](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/d157cabd767cdb32ed740c06240709833ec6e2a4))
* configurable site contents e.g. for imprint or about ([b019129](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/b01912974889820b59f11c0f30b99dcb1fb514ef))
* configurable site contents e.g. for imprint or about ([e2e7992](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/e2e7992b4157b866dfd66c86e9b08c7d8740b37b))
* configurable title and copyright holder ([843a0f8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/843a0f81d2e28fb8008476ea620fafdc3c7891b1))
* configurable title of info page ([a22d2c9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a22d2c9169f36306eb50ad4791fbfc87997e754b))
* make css vars configurable ([#412](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/412)) ([832fa03](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/832fa037aec2711ffddcdddd4bebe1f16b4e9e1c))
* make icons configurable ([#410](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/410)) ([06161e6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/06161e6f636bc258bc9abbe38102ac4023a6153f))
* specify query params in LOG_STATS_WHITELIST ([10c6800](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/10c68009ce56ef72061667d69d23fc47fc1611ca))


### BREAKING CHANGES

* Harmonisation:  several generalizations and optimizations that improve the re-usability of the "bielefeldGEOCLIENT".
* content for nutzungbedingungen, about and info
have to be set in data/site_contents before application start

Co-authored-by: jansule <suleiman@terrestris.de>
* The previously used config option
TIMETABLE_DEFAULT_CTIY was deprecated and can be removed from any
configuration. Instead use MAENGELMELDER_VISIBLE, MAENGELMELDER_URL,
MAENGELMELDER_TITLE, MAENGELMELDER_TEXT.
* change names of icon files
  * logo-sitebar-stadtplan.svg -> logo-header.svg
  * logo.png -> logo-background.png
  * logo_bielefeld.svg -> logo-top.svg

* fix: allow custom static files to overwrite default static files

* fix: introduce variables

* fix: variable handling
* content for nutzungbedingungen, about and info
have to be set in data/site_contents before application start

Co-authored-by: jansule <suleiman@terrestris.de>

## [1.15.12](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.11...1.15.12) (2026-05-06)


### Bug Fixes

* use webhook event  for documentation update ([30fc411](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/30fc411df395d66c900adf1026a776a839dc4388))

## [1.15.11](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.10...1.15.11) (2026-04-29)


### Bug Fixes

* **docs:** trigger gh-pages action on published release as well ([5f49261](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/5f49261dc917cf93bca8d85f62c32cc7bb4cc166))
* **release:** allow commenting on pull requests ([f10bb3a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f10bb3abd4b819474cd2d232733bb68e3dc0f963))

## [1.15.10](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.9...1.15.10) (2026-02-19)


### Bug Fixes

* pin numpy ([464716a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/464716a4744cba2597f271018fc4b1096e6f8e3e))

## [1.15.9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.8...1.15.9) (2026-02-19)


### Bug Fixes

* prepare next release ([2658876](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/265887618b5906592a641fb80c571b1cfca35528))

## [1.15.8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.7...1.15.8) (2026-01-30)


### Bug Fixes

* revert [#342](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/342) ([8a228b6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/8a228b6b38d6f590b1dce1b9ab8cda14487e179c))

## [1.15.7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.6...1.15.7) (2026-01-30)


### Bug Fixes

* pin version docker login ([49a93d2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/49a93d2c9c31fc4b611699aaa1315bf9972c3741))

## [1.15.6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.5...1.15.6) (2026-01-30)


### Bug Fixes

* use PAT to enable triggering of gh-pages build on release ([#342](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/342)) ([58e29f4](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/58e29f4169e3ce9762f9e3dcb78cc282390964f8))

## [1.15.5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.4...1.15.5) (2026-01-30)


### Bug Fixes

* add id-token permission for ghpages release ([d4e07b6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/d4e07b699edde831116e62a332e6232c76d64dce))
* use more general pattern for semver tags ([cea41f1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/cea41f1b2ce34af3e16fa63ca9f3e15e32bde512))

## [1.15.4](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.3...1.15.4) (2026-01-30)


### Bug Fixes

* update permissions for contents and pages ([0f550d9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/0f550d98676d07bff6270193c6161bb22d285464))

## [1.15.3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.2...1.15.3) (2026-01-29)


### Bug Fixes

* deploy documentation to github pages when git tag is created ([bed6876](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bed6876e15560de52f3ecd800594178098b689b0))

## [1.15.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.1...1.15.2) (2026-01-29)


### Bug Fixes

* semantic release triggers  event ([0806890](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/08068908793a6f7c50a170cea6b67081f126239d))

## [1.15.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.15.0...1.15.1) (2026-01-28)


### Bug Fixes

* documentation link ([8b4ff99](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/8b4ff99a1f58b77225fe2f7b0d6fa932a6d58c39))
* **layerswitcher:** adjust indent ([f402542](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f4025421c84d9f9dace335a05d8b11226ac0694b))

# [1.15.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.6...1.15.0) (2026-01-28)


### Bug Fixes

* **deps:** update anol ([e1dfa01](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/e1dfa019647620a55b84093cbf6f379adc808e37))
* introduce touch punch lib ([7d58a45](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/7d58a45c87806aef8c8ee6c448083f3999fda68b))


### Features

* add customControls ([d659110](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/d6591106339c83944b4b04dc13e4440a5b792018))

## [1.14.6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.5...1.14.6) (2026-01-27)


### Bug Fixes

* **layerswitcher:** indents ([e891d3c](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/e891d3c0ae02a0340ba04ed82fa96d43c186be96))

## [1.14.5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.4...1.14.5) (2025-12-17)


### Bug Fixes

* add transparency settings directive to mobiel index.html ([a8bd314](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a8bd314efe639c8e22f2bb439f6a4bd0f8a7d746))

## [1.14.4](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.3...1.14.4) (2025-12-16)


### Bug Fixes

* **deps:** update anol ([392fe64](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/392fe6487a584b2c3d5a4178f471f55564aae0f1))
* ensure that legends are loaded only once ([16b04d1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/16b04d13d6753bdb443aa4937ee79381c288457f))
* set constrainResolution to true ([532b2de](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/532b2debea6539471545b9033801a2b83958d186))
* update anol ([6c8e046](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/6c8e046447916820731681fb6b94744a30e032b4))

## [1.14.3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.2...1.14.3) (2025-12-04)


### Bug Fixes

* convert result to dictionary ([bdab6b7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bdab6b7d439668f1a9dac62943cfa236ecc439ca))
* open a connection before using execute ([77875c8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/77875c8ff0e46317e15ddb238ae921060e14c67b))

## [1.14.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.1...1.14.2) (2025-12-04)


### Bug Fixes

* use correct interface for check if function is callable ([5462672](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/54626723f6ba8e3160a071dd08c0f042123ca55c))

## [1.14.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.14.0...1.14.1) (2025-12-03)


### Bug Fixes

* rows are no dicts anymore ([6b02ea7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/6b02ea7f6663ea73358991a547e26b32a0fabd2e))

# [1.14.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.13.0...1.14.0) (2025-12-03)


### Bug Fixes

* create connection instead of using engine directly ([61c45e5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/61c45e585fbde9f7f71957bd3a3d8173895ff013))
* legend sidebar content panel visibility for big legends ([82b09d2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/82b09d2ce8a95564247b15c3d57bbb08171dc4d1))
* make datetime columns timestamp aware ([75bdb5f](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/75bdb5f8e157872ce3eaa216f9c6bf54960db0c2))


### Features

* **deps:** Update WTForms + corrected regexp that was causing a warning on startup ([2201f2a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/2201f2a13842839e2502fc77f1d4325a7e7e18e0))

# [1.13.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.5...1.13.0) (2025-11-26)


### Bug Fixes

* render legends only if legends are visible ([a12f6ad](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a12f6adf9445ee92a97fff2e83180be62b944ed4))
* use env before parameter ([b79d267](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/b79d267e0f3c754251b06535cce4012d03ced521))


### Features

* update to flask 2 ([841dbc3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/841dbc330e24c9860230ed5b509b529a07166ae3))
* update to flask 3 ([8e08c0b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/8e08c0bb7cb241cbdbaf057a80cae778bfab26e2))
* update to python3.12 ([c511b8a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/c511b8a451076227abe15f4c2f6ab30ee8ee7786))
* updating flask to 1.1.4 ([a78e9c7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a78e9c72fa7c241435cd13f43fb2e886d98bc0e4))

## [1.12.5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.4...1.12.5) (2025-11-13)


### Bug Fixes

* position close button at top and properly indent child layers without metadata button ([50e992e](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/50e992e315c4946039c1773286d970aae073a900))

## [1.12.4](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.3...1.12.4) (2025-11-13)


### Bug Fixes

* update anol to b5c31d16a71d0c005c423cf847d7a5e8c48e9d8c ([#357](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/357)) ([97a31b8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/97a31b81ae9b04bc257444778e0cf60ad2691a27))

## [1.12.3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.2...1.12.3) (2025-11-12)


### Bug Fixes

* layer indent for no group without metadata ([11666c9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/11666c944ab816a3e8c076871641cfa9d1ddddb7))

## [1.12.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.1...1.12.2) (2025-11-12)


### Bug Fixes

* print icons in STA layers ([#341](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/341)) ([224d8ae](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/224d8ae7ef2565fdc3ad2a1232a8c2d6dc5a16e3))
* show proper indentation ([714049d](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/714049d268bfc1c3d119ef8eda54d68d23f00c6c))

## [1.12.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.12.0...1.12.1) (2025-11-12)


### Bug Fixes

* remove indent for layer group title ([b2bb7ec](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/b2bb7ecb86e2a7a07c16c06b4fb0de1f0b4bcf25))

# [1.12.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.11.2...1.12.0) (2025-11-11)


### Bug Fixes

* from 01.11.2026 Bielefeld is represented by the new mayor Dr. Christiana Bauer ([#344](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/issues/344)) ([e2d23ff](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/e2d23ff7b3ab32520baf2c56f0f8b8883e128a15))
* issues transparency ([b3a5ee6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/b3a5ee612bd520851948c189bb3dd9dab621be6f))


### Features

* update anol ([413bf78](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/413bf788525bdc404002f952e7c29cfa50ba7f9a))

## [1.11.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.11.1...1.11.2) (2025-10-16)


### Bug Fixes

* Benennung der Variable id zu alkis_id korrigiert ([7149b21](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/7149b21e5dcce490eb8662dc9e3bdfd9265966f2))

## [1.11.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.11.0...1.11.1) (2025-10-15)


### Bug Fixes

* update gh-pages on release ([c3781b0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/c3781b0ac4b0aa0aab16c11f0cd81cf70e24ddb4))

# [1.11.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.10.0...1.11.0) (2025-10-15)


### Features

* hide sidebar on mobile when changing transparency ([bda637a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bda637ab092f8333d0985102d49feb5674544f0b))

# [1.10.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.9.0...1.10.0) (2025-10-14)


### Features

* support basic transparency in print for STA layers ([c7808e8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/c7808e8d2abf384786abebaac28b99ad8cf77985))
* Vereinheitlichung des ALKIS Loggings ([94b4855](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/94b48552b5ed24524bcc75f1299a4fa027201e4e))

# [1.9.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.8.2...1.9.0) (2025-09-18)


### Bug Fixes

* remove bielefeld internal layer ([f05916d](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f05916d8f14dcc03a1dc21c013464ba2ac15025b))
* styling ([1c4e864](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/1c4e8647c2fb8fd121bdd12e7ddd62883897afd8))
* translation ([cd2b5aa](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/cd2b5aaedc0b0036bde8e38b64b11cb72e083e0f))
* **TransparencySlider:** introduce transparency-settings module ([9b489cf](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/9b489cf7a5838970376bf35153a8c0acabd46e88))


### Features

* add cache-busting ([85e6f14](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/85e6f14328f49aa7a0b289fe6bc148e6b3762c54))
* add opacities to print ([ffe8785](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/ffe8785b58e788ca27e82e447c3120a7d710d589))
* improved style ([09ed94a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/09ed94a348bf4569d54f6b83a210206ff3335dcc))

## [1.8.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.8.1...1.8.2) (2025-08-14)


### Bug Fixes

* update anol to 7b1c3437a0160dda7272c377018d599817d846db ([96bd8f6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/96bd8f6f8d6a1e2d81a6138e6c7c1d2681eb4211))

## [1.8.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.8.0...1.8.1) (2025-08-14)


### Bug Fixes

* update anol to 24338a0144029c5ed98fc253bb907bb5ef26e296 ([4354e75](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/4354e75363fad6d22aa229d60efef24863bc48e5))

# [1.8.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.7.1...1.8.0) (2025-08-13)


### Bug Fixes

* set style of feature-properties separator ([9a561c7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/9a561c7a4cdaa204d13f475a985cf8fc2c1e8118))


### Features

* update anol to 738e6b5d04e8b57c2738479e42b8c8b062c18165 ([5ad7895](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/5ad789551021aaff7245512e738d3da582ae8f5e))

## [1.7.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.7.0...1.7.1) (2025-08-12)


### Bug Fixes

* improve validation of ol-flat style colors ([0b594c9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/0b594c99bcc5b474b2fb0138f220405111f3ad83))
* provide url for postgis/dynamic_geojson layers ([4c663be](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/4c663be0bb5391d591f1f9e936085a91ec56db53))
* update anol to 5acfbfd4ffac71efcd96e38476d61e10a57543c5 ([dae0fa2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/dae0fa237def5f4e17bde8059e27254a8e08c6e1))

# [1.7.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/1.6.1...1.7.0) (2025-08-11)


### Bug Fixes

* adjust stats logging ([0817b5b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/0817b5b6e33643623a565e6e3c8b11846e86fa0c))
* allow selecting text in anol-feature-properties ([960a5a4](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/960a5a4e2fd8d285f737207b82a890de3604dda8))
* digitize ([1667bf3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/1667bf3385d4d19a9854e3a82e321d0f1b1a8df8))
* improve css of feature-properties popup ([27bdbcb](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/27bdbcb3862c9417e147185fafed11f41abb9cb0))
* improved formatting of the stats logger ([a094a90](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a094a908538dce3066844f88accfd8207f31820d))
* **logging:** improve formatting of the stats logger ([79beab3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/79beab32d17862ccd198a7f67841215c5963b0f7))
* ng-required ([f8c5069](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/f8c50695c3f7a10572994b7fa1caa45333583f3a))
* set defaultVisibleLayers not visible at start ([9a7b75b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/9a7b75b9bee5e0dcd602d9e989826a81528c2d84))


### Features

* allow custom labels for featureinfo ([bf3ff41](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bf3ff41ee7a95d9e7916ee0011f36efb3b7d2225))
* support formatting dates in feature-properties ([65465ac](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/65465accac07b074bf9ff3082f2fffa729e10392))

## [1.6.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.6.0...1.6.1) (2025-07-11)


### Bug Fixes

* set tag format for semantic-release ([af8fe87](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/af8fe875673bd3f0155a3da415aa1ae97e28c8a6))

# [1.6.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.5.2...v1.6.0) (2025-07-11)


### Features

* add initial sensorthings layer configuration/validation ([bcccad5](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/bcccad573a91df5c6fd51337c9f97b3ab64f5b69))
* add proxy for sensorthings layers ([7b9d854](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/7b9d8549913a635bca83736c081c899df03538e7))
* sensorthings layer ([84032aa](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/84032aa44a0297782019880e2bd993bf5b54776b))
* **sensorthings:** add attributive styling ([955c46b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/955c46b8f827d4ec3402d567462afc6e516d575c))

## [1.5.2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.5.1...v1.5.2) (2025-06-13)


### Bug Fixes

* install certs in java truststore ([2118105](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/21181054e203e5f23fe05da8fbe7986d969cffec))

## [1.5.1](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.5.0...v1.5.1) (2025-06-12)


### Bug Fixes

* update anol version ([3fce39f](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/3fce39f81c3d25671f7bca0258d9e9c60ed0144a))

# [1.5.0](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.11...v1.5.0) (2025-03-14)


### Features

* copy icons to mapfish config in entrypoint ([00d74e3](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/00d74e36888a05820833575bf28a167af77c1bd0))

## [1.4.11](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.10...v1.4.11) (2025-03-11)


### Bug Fixes

* use correct output name for github action ([30f7e4b](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/30f7e4bf1faa97788ba738936e7feebf71b8cd0c))

## [1.4.10](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.9...v1.4.10) (2025-03-11)


### Bug Fixes

* use underscore instead of dash ([27998b2](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/27998b2a96fa106e60c2792642e93e7aa4f24773))

## [1.4.9](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.8...v1.4.9) (2025-03-11)


### Bug Fixes

* make image name lowercase ([58c9e93](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/58c9e93b2701d339f0fc0e5643101bbca40d875d))

## [1.4.8](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.7...v1.4.8) (2025-03-11)


### Bug Fixes

* integrate docker build into release workflow ([072d95a](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/072d95a65cc8ba9463118bd53d34d6844d468bcf))

## [1.4.7](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.6...v1.4.7) (2025-03-05)


### Bug Fixes

* update readme ([b649680](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/b6496808e10d9bd25a906ff42b3b3500538f8d67))

## [1.4.6](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/compare/v1.4.5...v1.4.6) (2025-03-05)


### Bug Fixes

* update readme ([a5b2542](https://github.com/stadt-bielefeld/bielefeldGEOCLIENT/commit/a5b254278875395aa972109c75494c0cd21062d3))
