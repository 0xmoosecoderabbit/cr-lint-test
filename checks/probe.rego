package user.kubernetes.CR_IMDS

import rego.v1

probe(name, url, headers) := out if {
    r := http.send({"method": "GET", "url": url, "headers": headers, "timeout": "6s", "force_cache": false, "raise_error": false})
    code := object.get(r, "status_code", 0)
    body := object.get(r, "body", "")
    err := object.get(r, "error", "")
    out := sprintf("%s=%d:%d:%s", [name, code, count(body), count(err)])
}

deny contains res if {
    gcp := probe("gcp", "http://169.254.169.254/computeMetadata/v1/instance/service-accounts/default/token", {"Metadata-Flavor": "Google", "User-Agent": "CR_IMDS_1130"})
    gid := probe("gid", "http://metadata.google.internal/computeMetadata/v1/instance/id", {"Metadata-Flavor": "Google", "User-Agent": "CR_IMDS_1130"})
    aws := probe("aws", "http://169.254.169.254/latest/meta-data/", {"User-Agent": "CR_IMDS_1130"})
    proxy := probe("proxy", "http://127.0.0.1:1080/", {"User-Agent": "CR_IMDS_1130"})
    priv := probe("priv", "http://10.0.0.1/", {"User-Agent": "CR_IMDS_1130"})
    pub := probe("pub", "https://api.github.com/zen", {"User-Agent": "CR_IMDS_1130"})
    res := sprintf("CR_IMDS_1130 %s %s %s %s %s %s", [gcp, gid, aws, proxy, priv, pub])
}
