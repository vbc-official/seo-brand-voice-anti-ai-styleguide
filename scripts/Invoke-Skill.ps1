<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-brand-voice-anti-ai-styleguide.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-brand-voice-anti-ai-styleguide'
)

$ErrorActionPreference = 'Stop'
$SkillId = '321'
$SkillSlug = 'seo-brand-voice-anti-ai-styleguide'
$RepoUrl = 'https://github.com/vbc-official/seo-brand-voice-anti-ai-styleguide.git'

$RequiredInputs = @(
    @{ Field = 'Brand Positioning & Audience'; Detail = 'Who you serve, how your best practitioners speak, and what your brand stands against.' },
    @{ Field = 'Reference Samples'; Detail = '2-3 existing pieces of copy (or competitor/admired examples) that feel ''right'' vs. ''off-brand''.' },
    @{ Field = 'Channel Scope'; Detail = 'Where the guide applies (website, blog, email, social, product microcopy, support).' },
    @{ Field = 'Formatting & Mechanics'; Detail = 'US vs. UK spelling, Oxford comma, title case vs. sentence case, punctuation rules (standard ASCII hyphens, no em-dashes).' }
)
$Checklist = @(
    'Actionable Brand Voice Styleguide with 3-4 ''X, not Y'' pillars and channel tone matrix.',
    'Categorized Anti-AI & Corporate-Jargon Blacklist with plain-English alternatives.',
    '3-5 annotated Before/After rewrite examples.',
    'Mechanics checklist and copy-pasteable AI writer guardrail prompt.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Defining a Distinct Brand Voice That Removes Generic AI Phrasing'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
