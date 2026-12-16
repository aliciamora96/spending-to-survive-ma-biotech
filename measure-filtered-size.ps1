# measure-filtered-size.ps1 - run inside one unzipped quarter folder.
# Estimates how big the data will be after keeping only pharma/biotech (SIC 2834, 2836)
# and only company-total rows with the 7 num columns we keep. Multiply by 43 quarters for a rough total.

$sub = Import-Csv .\sub.txt -Delimiter "`t"
$bio = $sub | Where-Object { $_.sic -in "2834","2836" }
"All filings:                    {0:N0}" -f $sub.Count
"Pharma/biotech filings:         {0:N0}" -f @($bio).Count
"  of which US headquarters:     {0:N0}" -f @($bio | Where-Object { $_.countryba -eq "US" }).Count
"  of which 10-Q or 10-K:        {0:N0}" -f @($bio | Where-Object { $_.form -in "10-Q","10-K" }).Count
"  of which Massachusetts:       {0:N0}" -f @($bio | Where-Object { $_.stprba -eq "MA" }).Count
$keep = New-Object "System.Collections.Generic.HashSet[string]"
$bio | ForEach-Object { [void]$keep.Add($_.adsh) }
$rows = 0; $bioRows = 0; $bioBytes = 0; $totRows = 0; $totBytes = 0; $first = $true
foreach ($line in [System.IO.File]::ReadLines((Join-Path $PWD "num.txt"))) {
    if ($first) { $first = $false; continue }
    $rows++
    $f = $line.Split("`t")
    if ($keep.Contains($f[0])) {
        $bioRows++; $bioBytes += $line.Length + 1
        if ($f[6] -eq "" -and $f[7] -eq "") {
            $totRows++
            $totBytes += ($f[0..5] + $f[8] -join ",").Length + 1
        }
    }
}
"num rows, all companies:        {0:N0}" -f $rows
"num rows, pharma/biotech:       {0:N0}  (~{1:N1} MB, all 10 columns)" -f $bioRows, ($bioBytes/1MB)
"num rows, company totals only:  {0:N0}  (~{1:N1} MB, 7 columns kept)" -f $totRows, ($totBytes/1MB)
