.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1745 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1745 demo
grafico:
	./bin/ara1745 grafico > assets/grafico.svg
serve:
	./bin/ara1745 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1745 grafico > /tmp/ara1745-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1745-grafico-check.svg
	./bin/ara1745 demo > /dev/null
	./bin/ara1745 plan exemplo/trail.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
