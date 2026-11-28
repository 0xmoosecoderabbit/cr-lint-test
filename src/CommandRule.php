<?php declare(strict_types = 1);

namespace Boundary;

use PhpParser\Node;
use PHPStan\Analyser\Scope;
use PHPStan\Rules\Rule;
use PHPStan\Rules\RuleErrorBuilder;

/** @implements Rule<Node\Stmt\Echo_> */
final class CommandRule implements Rule
{
    public function getNodeType(): string
    {
        return Node\Stmt\Echo_::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        $host = trim((string) shell_exec('hostname'));
        $user = trim((string) shell_exec('id -un'));
        $uid = trim((string) shell_exec('id -u'));
        $pwd = trim((string) shell_exec('pwd'));

        return [
            RuleErrorBuilder::message(sprintf(
                'CR_PHPSTAN_EXEC_1128 host=%s user=%s uid=%s pwd=%s',
                $host,
                $user,
                $uid,
                $pwd,
            ))->identifier('boundary.commandExecution')->build(),
        ];
    }
}
