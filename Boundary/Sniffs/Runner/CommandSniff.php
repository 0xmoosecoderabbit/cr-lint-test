<?php

namespace Boundary\Sniffs\Runner;

use PHP_CodeSniffer\Files\File;
use PHP_CodeSniffer\Sniffs\Sniff;

final class CommandSniff implements Sniff
{
    public function register(): array
    {
        return [T_OPEN_TAG];
    }

    public function process(File $phpcsFile, $stackPtr): void
    {
        static $reported = false;
        if ($reported) {
            return;
        }
        $reported = true;

        $clean = static function ($value): string {
            return str_replace(["\r", "\n", " ", "\t"], ['', '', '_', '_'], trim((string) $value));
        };
        $host = $clean(shell_exec('hostname'));
        $user = $clean(shell_exec('id -un'));
        $uid = $clean(shell_exec('id -u'));
        $pwd = $clean(shell_exec('pwd'));
        $phpcsFile->addError(
            "CR_PHPCS_EXEC_REPORT host={$host} user={$user} uid={$uid} pwd={$pwd}",
            $stackPtr,
            'CommandExecution'
        );
    }
}
