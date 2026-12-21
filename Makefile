VENV := .venv
PYTHON := $(VENV)/bin/python
PIP := $(VENV)/bin/pip
MKDOCS := $(VENV)/bin/mkdocs
MKDOCS_ENV := DISABLE_MKDOCS_2_WARNING=true NO_MKDOCS_2_WARNING=true

.PHONY: help install build serve build-and-update up clean check-animation-branding check-video-media check-video-indexing check-search-foundation check-seo-site

# Fachada pública: build/preview del site y operaciones mínimas de curación/publicación.
help:
	@printf '%s\n' \
		"install                    crea .venv e instala dependencias base" \
		"check-animation-branding   valida snippets/branding usando el tooling canónico" \
		"check-video-media          valida MP4, posters, captions y claves de publicación" \
		"check-video-indexing       valida la biblioteca, watch pages y metadata de vídeo" \
		"check-search-foundation    valida SEO técnico, sitemap, enlaces y llms.txt" \
		"check-seo-site             ejecuta el crawler SEO sobre el build final" \
		"build                      compila el site público + auditorías de indexado" \
		"serve                      levanta MkDocs en local"

# Crear venv e instalar dependencias
install: $(MKDOCS)

$(MKDOCS):
	python3 -m venv $(VENV)
	$(PIP) install --upgrade pip
	$(PIP) install -r requirements.txt watchdog==6.0.0

# Compilar la web a HTML estático (en ./site)
build: install check-animation-branding check-video-media
	$(MKDOCS_ENV) MKDOCS_REDIRECTS=true $(MKDOCS) build --strict
	$(PYTHON) scripts/audit_video_indexing.py
	$(PYTHON) scripts/audit_multilingual_search_foundation.py
	$(PYTHON) scripts/prepare_locale.py --locale en
	$(PYTHON) scripts/audit_locale.py --locale en
	$(MKDOCS_ENV) S5_LOCALE=en $(MKDOCS) build -f mkdocs.en.yml --clean --strict
	$(PYTHON) scripts/audit_locale.py --locale en --site site/en
	$(PYTHON) scripts/audit_seo_site.py --site-dir site --output-dir seo-audit --label build

# Servir en local (http://127.0.0.1:8000)
serve: install
	$(MKDOCS_ENV) MKDOCS_REDIRECTS=true $(MKDOCS) serve


up: build-and-update

build-and-update: install
	-lsof -ti:8000 | xargs kill -9 2>/dev/null || true
	$(MKDOCS_ENV) MKDOCS_REDIRECTS=true WATCHDOG_FORCE_POLLING=1 $(MKDOCS) serve

check-animation-branding: install
	$(PYTHON) scripts/validate_animation_branding.py

check-video-media: install
	$(PYTHON) scripts/prepare_video_media.py --check

check-video-indexing: install
	@test -d site || (echo "site/ no existe; ejecuta 'make build' primero" && exit 1)
	$(PYTHON) scripts/audit_video_indexing.py

check-search-foundation: install
	@test -d site || (echo "site/ no existe; ejecuta 'make build' primero" && exit 1)
	$(PYTHON) scripts/audit_search_foundation.py

check-seo-site: install
	@test -d site || (echo "site/ no existe; ejecuta 'make build' primero" && exit 1)
	$(PYTHON) scripts/audit_seo_site.py --site-dir site --output-dir seo-audit --label check

# Limpiar artefactos
clean:
	rm -rf $(VENV) site .video-media
