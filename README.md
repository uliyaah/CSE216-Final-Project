# Jelly UI System Replication Project

For our CSE 216 final project, we replicated Jelly, a system for creating generative, malleable user interfaces initially proposed in [this paper](https://dl.acm.org/doi/full/10.1145/3706598.3713285).

## Video Demo

https://github.com/user-attachments/assets/c39fe48c-d48c-4929-9595-37285e10fc50

## Tech Stack

We used the following tech stack for our project:
- [Flask](https://flask.palletsprojects.com/en/stable/) - a Python library to create a simple REST API that we used for communication between our React frontend with our local LLM
- [Ollama](https://ollama.com/) - platform to run AI models locally. For this project, we use [qwen3:8b](https://ollama.com/library/qwen3:8b) for intent classification and [qwen3:4b-instruct](https://ollama.com/library/qwen3:4b-instruct) for information extraction and verification
- [React](https://react.dev/) - JavaScript web framework to create our user-facing web application
- [MUI](https://mui.com/) - React UI component library that implements [Material Design](https://m3.material.io/), the design system developed by Google
- [Photon](https://photon.komoot.io/) - open-source geocoder that uses OpenStreetMap data that we use to get location data
- 
Local Qwen3 8B selects map JSON or `null`, with reasoning disabled.
`map_selector.py` contains the prompts, model calls, context resolution, and CLI.
`evaluate.py` checks all 55 cases and saves actual outputs and timings to
`results.json`. See [EXPERIMENT_SUMMARY.md](EXPERIMENT_SUMMARY.md) for the findings.

## Overview

Our project narrows the scope of the system proposed in the [Jelly paper](https://dl.acm.org/doi/full/10.1145/3706598.3713285), we narrow the LLM generation of UI specification and object-relational schema to geolocation data to showcase a simple mock task scenario of planning a dinner outing.

## Tests

```sh
python -m unittest discover -s tests
python evaluate_experimental.py --cache tests/photon_cache.json
python evaluate_experimental.py --cases cases.json --presence-only --cache tests/photon_cache.json --output tests/map_legacy_results.json
python evaluate_experimental.py --cases tests/map_intent_cases.json --intent-only --output tests/map_intent_results.json
```

Pin tests check identity, count, coordinate distance and source records.
References and empty maps cannot earn a correct-pin score. The original 55
cases check only map/null, not reference identity. Intent tests separately
check whether a map is requested, regardless of lookup availability.

Our tests resulted in the following scores:

| Check | Result |
| --- | ---: |
| Original map/null cases | 55/55 |
| Verified pin results | 79/92; 4 false result maps |
| Broader intent cases | 92/97 |
| Two fresh intent sets | 32/36 and 17/24 |

Six exploratory pin cases and one ambiguous intent case are unscored. Some
quoted requests, unknown personal references and fuzzy place matches still
fail. Fixed model settings do not guarantee identical outputs on every run.
The six deterministic contract tests pass. The migration also reproduced all
153 saved prototype cases with identical model requests, lookups and outputs.

