import pandas as pd


def coerce_numeric_columns(frame: pd.DataFrame) -> pd.DataFrame:
    """Convert selected raw CSV columns to numeric values, coercing blanks to NaN."""
    return frame.apply(pd.to_numeric, errors="coerce")
