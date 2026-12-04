import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-mcp-page',
  imports: [RouterLink],
  templateUrl: './mcp-page.html',
  styleUrl: './mcp-page.scss',
})
export class McpPage {
  protected readonly urls = siteUrls;
  protected readonly build = `cd backend
cargo build --locked --bin open-trading-mcp`;
  protected readonly clientConfig = `{
  "mcpServers": {
    "open-trading-mcp": {
      "command": "/absolute/path/to/OpenTrading/backend/target/debug/open-trading-mcp",
      "env": {
        "OT_RUST_URL": "http://localhost:2000",
        "OT_NEST_URL": "http://localhost:3000"
      }
    }
  }
}`;
  protected readonly request = `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "market_ohlc",
    "arguments": {
      "symbol": "BTCUSDT",
      "interval": "1h",
      "exchange_id": 1,
      "limit": 20,
      "market_type": "spot"
    }
  }
}`;
  protected readonly resultShape = `type Candle = {
  open_time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

// JSON decoded from result.content[0].text
type DecodedResult = Candle[];`;
  protected readonly smoke = 'bash make/mcp/smoke-product-mcp.sh';
  protected readonly domains = [
    {
      name: 'Markets & indicators',
      tools: 'list_exchanges · market_ohlc · indicator_bundle',
      dependency: 'Shared Rust market code; exchange access for market data.',
    },
    {
      name: 'Live feed & order book',
      tools: 'feed_snapshot · market_orderbook',
      dependency:
        'Running Rust API. A result can be null before feed data exists.',
    },
    {
      name: 'Plans & pattern recognition',
      tools: 'generate_trading_plan · recognize_pattern',
      dependency:
        'Rust API plus the configured model providers and credentials.',
    },
    {
      name: 'Alerts & watchlists',
      tools: 'alerts_get_store · watchlists_get',
      dependency:
        'NestJS and a Nest session; the MCP session is separate by default.',
    },
  ] as const;
}
