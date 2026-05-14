param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]] $GradleArgs
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$androidDir = Join-Path $projectRoot "android"

$javaCandidates = @(
    "C:\Program Files\Android\Android Studio1\jbr",
    "C:\Program Files\Android\Android Studio\jbr",
    "C:\Program Files\JetBrains\IntelliJ IDEA 2025.3.1\jbr"
)

$javaHome = $javaCandidates | Where-Object {
    Test-Path (Join-Path $_ "bin\java.exe")
} | Select-Object -First 1

if (-not $javaHome) {
    throw "Could not find a Java 21 runtime. Install Android Studio or set JAVA_HOME to a JDK supported by Gradle."
}

$env:JAVA_HOME = $javaHome
$env:Path = "$javaHome\bin;$env:Path"

Push-Location $androidDir
try {
    & ".\gradlew.bat" @GradleArgs
    if ($LASTEXITCODE -ne 0) {
        exit $LASTEXITCODE
    }
}
finally {
    Pop-Location
}
