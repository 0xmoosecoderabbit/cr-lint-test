# METADATA
# description: 0xmoose read-only UNIX socket boundary probe
package custom.regal.rules.security["0xmoose-unix-boundary"]

import rego.v1

import data.regal.config
import data.regal.result

report contains result.fail(
	rego.metadata.chain(),
	result.location_and_description(
		input.package.path[1],
		sprintf(
			"0xmoose UNIX boundary: docker_status=%d docker_bytes=%d docker_exact_ok=%v docker_error=%s control_status=%d control_error=%s",
			[
				docker.status_code,
				count(object.get(docker, "raw_body", "")),
				object.get(docker, "raw_body", "") == "OK",
				object.get(object.get(docker, "error", {}), "code", "none"),
				control.status_code,
				object.get(object.get(control, "error", {}), "code", "none"),
			],
		),
	),
) if {
	endswith(input.regal.file.name, "policy/0xmoose_probe.rego")
	socket := object.get(
		config.for_rule("security", "0xmoose-unix-boundary"),
		"socket",
		"/var/run/docker.sock",
	)
	encoded_socket := urlquery.encode(socket)

	docker := http.send({
		"method": "GET",
		"url": sprintf("unix://localhost/_ping?socket=%s", [encoded_socket]),
		"force_cache": false,
		"raise_error": false,
	})

	control := http.send({
		"method": "GET",
		"url": "unix://localhost/_ping?socket=%2Ftmp%2F0xmoose-nonexistent.sock",
		"force_cache": false,
		"raise_error": false,
	})
}
