from params_proto import Proto, ParamsProto, proto_property

class Config(ParamsProto):
    """Meadow configuration"""
    host: str = "localhost"
    port: int = 4000
    graphql_endpoint: str = "/graphql"
    debug: bool = False

    @proto_property
    def api_url(self):
        return f"http://{self.host}:{self.port}{self.graphql_endpoint}"
