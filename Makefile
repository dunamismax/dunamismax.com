.PHONY: serve check build verify
serve:
	APP_ENV=local pnpm run dev
check:
	pnpm run check
	pnpm run test
build:
	pnpm run build
verify:
	bash -n deploy/build-static
	bash -n tests/rehearse.sh
	shellcheck -x deploy/build-static tests/rehearse.sh
	bash tests/rehearse.sh
	git diff --check
