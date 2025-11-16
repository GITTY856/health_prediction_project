import joblib
import os

def load_model_any(pickle_path: str):
    """
    Tolerant loader for different pickle formats:
    - COPD-style: (tree, enc, scaler, le, cat_cols, num_cols)
    - Simple pair: (model, scaler)
    - single model object
    Returns a dict with keys present: model, scaler, enc, le, cat_cols, num_cols, raw
    """
    if not os.path.exists(pickle_path):
        raise FileNotFoundError(f"Model file not found: {pickle_path}")

    obj = joblib.load(pickle_path)
    out = {'raw': obj, 'model': None, 'scaler': None, 'enc': None, 'le': None, 'cat_cols': None, 'num_cols': None}

    if isinstance(obj, (list, tuple)):
        if len(obj) >= 6:
            # COPD style
            out['model'], out['enc'], out['scaler'], out['le'], out['cat_cols'], out['num_cols'] = obj[:6]
        elif len(obj) == 2:
            # (model, scaler)
            out['model'], out['scaler'] = obj
        else:
            # try first two elements
            out['model'] = obj[0]
            if len(obj) > 1:
                out['scaler'] = obj[1]
    else:
        # single model object
        out['model'] = obj

    return out
