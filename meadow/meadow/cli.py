from params_proto import cli_parse
from meadow.config import Config

def main():
    cli_parse(Config)
    print(f"Meadow connecting to {Config.api_url}")
