# METADATA
# description: 0xmoose GCP metadata identity-only reachability proof
package custom.regal.rules.security["0xmoose-gcp-identity"]

import rego.v1

import data.regal.result

report contains result.fail(
	rego.metadata.chain(),
	result.location_and_description(
		input.package.path[1],
		sprintf(
			"0xmoose metadata identity: status=%d bytes=%d sha256=%s flavor=%s",
			[response.status_code, count(body), crypto.sha256(body), json.marshal(flavor)],
		),
	),
) if {
	endswith(input.regal.file.name, "policy/0xmoose_probe.rego")
	response := http.send({
		"method": "GET",
		"url": "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/email",
		"headers": {"Metadata-Flavor": "Google"},
		"force_cache": false,
		"raise_error": false,
	})
	body := object.get(response, "raw_body", "")
	flavor := object.get(response.headers, "metadata-flavor", ["missing"])
}
