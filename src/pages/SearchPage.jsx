import { useState, useEffect } from 'react';
import { useSearch } from '@/contexts/SearchContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, MapPin, DollarSign, Clock, Star, Loader2, CheckCircle, Eye, SlidersHorizontal, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AVAILABILITY_OPTIONS,
  EMPTY_FILTERS,
  SALARY_FILTER_OPTIONS,
  activeFilterChips,
  removeFilter,
} from '@/lib/searchFilters';

const CandidateCard = ({ candidate }) => {
  const navigate = useNavigate();
  const [interestSent, setInterestSent] = useState(false);
  const profilePath = `/profile/${candidate.id}`;

  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-lg"
      onClick={() => navigate(profilePath)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-teal-500 font-bold text-white">
              {candidate.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <CardTitle className="truncate text-lg">
                <Link
                  to={profilePath}
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline"
                >
                  {candidate.name}
                </Link>
              </CardTitle>
              <p className="truncate text-muted-foreground">{candidate.title}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {candidate.isVerified && (
              <CheckCircle className="h-5 w-5 text-green-600" aria-label="פרופיל מאומת" />
            )}
            {candidate.isOnline && (
              <div className="h-3 w-3 rounded-full bg-green-500" aria-label="מחובר כעת" />
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex min-w-0 items-center gap-1">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="truncate">{candidate.location}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1">
            <Clock className="h-4 w-4 shrink-0" />
            <span className="truncate">{candidate.experience}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1">
            <DollarSign className="h-4 w-4 shrink-0" />
            <span className="truncate">{candidate.salary}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
          <span className="font-medium">{candidate.rating}</span>
          <span className="text-sm text-muted-foreground">
            • {candidate.workType} • {candidate.availability}
          </span>
        </div>

        <p className="line-clamp-3 text-sm text-muted-foreground">{candidate.bio}</p>

        <div className="flex flex-wrap gap-2">
          {candidate.skills.slice(0, 4).map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {candidate.skills.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{candidate.skills.length - 4}
            </Badge>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            className="min-h-[44px] flex-1"
            disabled={interestSent}
            onClick={(e) => {
              e.stopPropagation();
              setInterestSent(true);
            }}
          >
            {interestSent ? 'בקשת העניין נשלחה' : 'שלח בקשת עניין'}
          </Button>
          <Button variant="outline" className="min-h-[44px] flex-1" asChild>
            <Link to={profilePath} onClick={(e) => e.stopPropagation()}>
              <Eye className="h-4 w-4" />
              צפה בפרופיל
            </Link>
          </Button>
        </div>

        {candidate.matchScore && (
          <div className="text-center">
            <Badge variant="outline" className="border-green-700 text-green-700">
              התאמה: {candidate.matchScore}%
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const SearchPage = () => {
  const {
    searchResults,
    loading,
    filters,
    searchCandidates,
    updateFilters,
    clearFilters,
    getLocations,
    totalResults
  } = useSearch();

  const [localFilters, setLocalFilters] = useState(filters);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    // Load initial results (mount only; later searches go through the form)
    searchCandidates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyFilters = async (nextFilters) => {
    updateFilters(nextFilters);
    await searchCandidates(nextFilters);
  };

  const handleSearch = async (e) => {
    e?.preventDefault();
    await applyFilters(localFilters);
    setFiltersOpen(false);
  };

  const handleClearFilters = () => {
    // clearFilters() also restores the full candidate list as results.
    setLocalFilters(EMPTY_FILTERS);
    clearFilters();
  };

  const handleRemoveChip = async (chipKey) => {
    const nextFilters = removeFilter(filters, chipKey);
    setLocalFilters(nextFilters);
    await applyFilters(nextFilters);
  };

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const chips = activeFilterChips(filters);
  const pendingCount = activeFilterChips(localFilters).length;

  return (
    <div className="container mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">חיפוש מועמדים</h1>
        <p className="text-muted-foreground">
          מצאו את המועמדים המתאימים ביותר לצרכים שלכם
        </p>
      </div>

      {/* Search Filters: free text always visible; the rest collapse on
          phones behind a counted toggle, with removable chips for what
          is currently applied. */}
      <Card>
        <CardContent>
          <form onSubmit={handleSearch}>
            <div className="flex gap-2">
              <div className="min-w-0 flex-1">
                <Label htmlFor="keywords" className="sr-only">חיפוש חופשי</Label>
                <Input
                  id="keywords"
                  type="search"
                  enterKeyHint="search"
                  placeholder="כישורים, תפקיד, חברה..."
                  value={localFilters.keywords}
                  onChange={(e) => handleFilterChange('keywords', e.target.value)}
                />
              </div>
              <Button type="submit" disabled={loading} className="min-h-[44px] shrink-0">
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
                חפש
              </Button>
              <Button
                type="button"
                variant="outline"
                aria-expanded={filtersOpen}
                aria-controls="search-filters-panel"
                onClick={() => setFiltersOpen((open) => !open)}
                className="min-h-[44px] shrink-0 md:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                פילטרים{pendingCount > 0 ? ` (${pendingCount})` : ''}
              </Button>
            </div>

            {chips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="פילטרים פעילים">
                {chips.map((chip) => (
                  <span
                    key={chip.key}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 py-1 pe-1 ps-3 text-sm font-medium text-foreground"
                  >
                    {chip.label}
                    <button
                      type="button"
                      aria-label={`הסרת פילטר ${chip.label}`}
                      onClick={() => handleRemoveChip(chip.key)}
                      className="flex size-[32px] items-center justify-center rounded-full hover:bg-primary/20"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                ))}
                {/* Clear sits apart from Search so it is not tapped by mistake. */}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="ms-auto inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-destructive underline"
                >
                  נקה הכול
                </button>
              </div>
            )}

            <div
              id="search-filters-panel"
              className={`${filtersOpen ? 'mt-4 grid' : 'hidden'} grid-cols-1 gap-4 md:mt-4 md:grid md:grid-cols-2 lg:grid-cols-3`}
            >
              <div className="space-y-2">
                <Label>מיקום</Label>
                <Select
                  value={localFilters.location}
                  onValueChange={(value) => handleFilterChange('location', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="בחר מיקום" />
                  </SelectTrigger>
                  <SelectContent>
                    {getLocations().map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>ניסיון</Label>
                <Select
                  value={localFilters.experience}
                  onValueChange={(value) => handleFilterChange('experience', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="שנות ניסיון" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ שנים</SelectItem>
                    <SelectItem value="3">3+ שנים</SelectItem>
                    <SelectItem value="5">5+ שנים</SelectItem>
                    <SelectItem value="7">7+ שנים</SelectItem>
                    <SelectItem value="10">10+ שנים</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>סוג עבודה</Label>
                <Select
                  value={localFilters.workType}
                  onValueChange={(value) => handleFilterChange('workType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="סוג עבודה" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="במשרד">במשרד</SelectItem>
                    <SelectItem value="מרחוק">מרחוק</SelectItem>
                    <SelectItem value="היברידי">היברידי</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>שכר מבוקש</Label>
                <Select
                  value={localFilters.salary}
                  onValueChange={(value) => handleFilterChange('salary', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="טווח שכר" />
                  </SelectTrigger>
                  <SelectContent>
                    {SALARY_FILTER_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>זמינות</Label>
                <Select
                  value={localFilters.availability}
                  onValueChange={(value) => handleFilterChange('availability', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="זמינות להתחלה" />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABILITY_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <Button type="submit" disabled={loading} className="min-h-[44px] flex-1 md:flex-none">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    מחפש...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    חפש עם הפילטרים
                  </>
                )}
              </Button>
              {chips.length === 0 && pendingCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-destructive underline"
                >
                  נקה הכול
                </button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">תוצאות חיפוש</h2>
          <span className="text-muted-foreground">
            {totalResults} מועמדים נמצאו
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : searchResults.length === 0 ? (
          <Alert>
            <AlertDescription>
              לא נמצאו מועמדים התואמים לקריטריונים שלכם. נסו לשנות את הפילטרים.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {searchResults.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
