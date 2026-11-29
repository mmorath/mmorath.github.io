# =============================================================================
# mmorath.github.io — Makefile
#
# Convenience wrapper around the MkDocs (Material) site published via GitHub
# Pages at https://mmorath.github.io/.
#
#   - edit:    Markdown in docs/ + mkdocs.yml on `main`
#   - preview: `make serve`  (live reload at http://127.0.0.1:8000)
#   - publish: `make deploy` (builds + force-pushes to the `gh-pages` branch)
#
# Run `make` (or `make help`) with no target to see a colourised list.
# =============================================================================

# ----- Config ----------------------------------------------------------------
MKDOCS    := mkdocs
SITE_DIR  := site
SERVE_ADDR := 127.0.0.1:8000

# ----- Colours (ANSI; honoured by the help target) ---------------------------
CYAN  := \033[36m
BOLD  := \033[1m
DIM   := \033[2m
RESET := \033[0m

.DEFAULT_GOAL := help

# =============================================================================
##@ General
# =============================================================================

help: ## Show this help
	@awk 'BEGIN { \
		FS = ":.*##"; \
		printf "\n$(BOLD)mmorath.github.io — site targets$(RESET)\n$(DIM)usage: make <target>$(RESET)\n"; \
	} \
	/^[a-zA-Z0-9_-]+:.*?##/ { printf "  $(CYAN)%-16s$(RESET) %s\n", $$1, $$2 } \
	/^##@/ { printf "\n$(BOLD)%s$(RESET)\n", substr($$0, 5) } \
	END { printf "\n" }' $(MAKEFILE_LIST)

# =============================================================================
##@ Setup
# =============================================================================

install: ## Install the docs toolchain (mkdocs-material + i18n + glightbox) via pip
	@printf "$(CYAN)Installing mkdocs-material + mkdocs-static-i18n + mkdocs-glightbox$(RESET)\n"
	@pip install --upgrade mkdocs-material mkdocs-static-i18n mkdocs-glightbox

# =============================================================================
##@ Screenshots
# =============================================================================

# The app repos own their screenshots — each captures the whole set once per
# language with its own `make screenshots`. This pulls the handful the site
# embeds out of those repos and downscales them to the height the pages render,
# per language. Sources default to sibling clones; override with
# HECATE_CAPTURE_REPO / HECATE_ADMIN_REPO.
screens: ## Sync the app screenshots into docs/assets/screens/<lang> (all languages)
	@python3 tools/sync_screenshots.py $(if $(SCREEN_LANG),--lang $(SCREEN_LANG),)

screens-check: ## Report which site screenshots are older than the app repos' (writes nothing)
	@python3 tools/sync_screenshots.py --check $(if $(SCREEN_LANG),--lang $(SCREEN_LANG),)

# Apple's App Store badge is a licensed mark: downloaded, never redrawn. The
# endpoint below is the one Apple's own Marketing Tools page uses; it answers
# with the SVG directly (no ZIP). Two colours per language because the site has
# a light/dark toggle and Apple's rule is black-on-light, white-on-dark.
BADGE_URL := https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store
BADGE_DIR := docs/assets/appstore

badges: ## Re-download the App Store badges (4 languages x black/white) into docs/assets/appstore/
	@mkdir -p $(BADGE_DIR)
	@for loc in en-us de-de es-es fr-fr; do \
	  for col in black white; do \
	    curl -fsS "$(BADGE_URL)/$$col/$$loc" -o "$(BADGE_DIR)/$$loc-$$col.svg" || exit 1; \
	    printf "  $(DIM)ok$(RESET)   $(BADGE_DIR)/$$loc-$$col.svg\n"; \
	  done; \
	done

# =============================================================================
##@ Site
# =============================================================================

desktop-privacy: ## Copy "Datenschutz — Desktop" from hecate-meta into the Capture/Admin privacy pages
	python3 tools/desktop_privacy.py

desktop-privacy-check: ## Are the desktop blocks of the privacy pages up to date with hecate-meta? (writes nothing)
	python3 tools/desktop_privacy.py --check

# Press, brand and partner kits. Built in the private business repo
# (`make kits` there); this copies the six PDFs, the six ZIPs and the two
# logo previews into docs/assets/press/. The site never builds them itself.
BUSINESS_REPO ?= ../hecate-business
PRESS_DIR := docs/assets/press

press: ## Copy the press/brand/partner kits (PDF + ZIP, DE + EN) from hecate-business
	@test -d $(BUSINESS_REPO)/dist/kits || { echo "no $(BUSINESS_REPO)/dist/kits -- run 'make kits' there first"; exit 1; }
	@mkdir -p $(PRESS_DIR)
	@for k in brand-kit pressekit partner-kit; do \
	  cp $(BUSINESS_REPO)/dist/$$k.pdf $(BUSINESS_REPO)/dist/$$k-en.pdf $(PRESS_DIR)/ || exit 1; \
	  cp $(BUSINESS_REPO)/dist/kits/hecate-$$k-de.zip $(BUSINESS_REPO)/dist/kits/hecate-$$k-en.zip $(PRESS_DIR)/ || exit 1; \
	done
	@cp $(BUSINESS_REPO)/marketing/logo/hecate-lockup-black.svg $(BUSINESS_REPO)/marketing/logo/hecate-lockup-white.svg $(PRESS_DIR)/
	@cp $(BUSINESS_REPO)/marketing/logo/hecate-lockup-stacked-black.svg $(BUSINESS_REPO)/marketing/logo/hecate-lockup-stacked-white.svg $(PRESS_DIR)/
	@printf "$(DIM)new or changed documents need the owner's release: python3 tools/check_release.py --approve <file>$(RESET)\n"
	@printf "$(DIM)copied → $(PRESS_DIR)/$(RESET)\n"

serve: ## Live-preview the site with reload (http://127.0.0.1:8000)
	@$(MKDOCS) serve -a $(SERVE_ADDR)

# Own sites of the Mac apps, each with its own mkdocs.yml under apps/<name>/,
# served at hecateapps.com/<name>/ next to Hecate (same repo, same gh-pages).
APPS := leafrelief frameworthy huntthatmeter

release-check: ## Is every published document released by the owner? (owner rule 2026-11-29)
	@python3 tools/check_release.py

build: release-check ## Build Hecate + the app sites into ./site (clean, strict)
	@$(MKDOCS) build --clean
	@for a in $(APPS); do $(MKDOCS) build --strict -f apps/$$a/mkdocs.yml -d $(CURDIR)/$(SITE_DIR)/$$a || exit 1; done
	@printf "$(DIM)built → $(SITE_DIR)/ (hecate + $(APPS))$(RESET)\n"

serve-%: ## Live-preview one app site, e.g. make serve-leafrelief
	@$(MKDOCS) serve -f apps/$*/mkdocs.yml -a $(SERVE_ADDR)

deploy: build ## Build all + publish to the gh-pages branch (republishes the live site)
	@printf "$(BOLD)Publishing to GitHub Pages (gh-pages)…$(RESET)\n"
	@ghp-import --no-jekyll --push --force --branch gh-pages --message "Deploy $$(git rev-parse --short HEAD)" $(SITE_DIR)
	@printf "$(DIM)live → https://hecateapps.com/ (+ $(APPS))$(RESET)\n"

clean: ## Remove the local build output (./site)
	@rm -rf $(SITE_DIR)
	@printf "$(DIM)removed $(SITE_DIR)/$(RESET)\n"

.PHONY: release-check press hooks desktop-privacy desktop-privacy-check help install screens screens-check badges serve build deploy clean

hooks: ## Activate the repo's git hooks (authorship gate, CONTRIBUTING.md)
	git config core.hooksPath .githooks
	@echo "core.hooksPath = $$(git config core.hooksPath)"
